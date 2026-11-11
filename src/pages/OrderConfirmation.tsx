import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { formatUGX } from "../lib/format";
import { findPayment, findZone } from "../lib/order";
import { readPlacedOrder, type PlacedOrder } from "../lib/placedOrder";
import { site, telLink } from "../data/site";
import { useToast } from "../store/toast";

export default function OrderConfirmation() {
  const { reference } = useParams<{ reference: string }>();
  const location = useLocation();
  const { toast } = useToast();

  // Router state on first paint; sessionStorage after a refresh.
  const [order, setOrder] = useState<PlacedOrder | null>(
    (location.state as PlacedOrder | null) ?? null,
  );

  useEffect(() => {
    if (order) return;
    setOrder(readPlacedOrder(reference));
  }, [order, reference]);

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-4 pb-24 pt-16 text-center sm:px-6 sm:pt-20">
        <h1 className="text-3xl font-bold tracking-tight text-brand-black sm:text-4xl">
          Order {reference}
        </h1>
        <p className="mt-3 text-neutral-500">
          We can't find the details of this order in this browser — it may have been placed on
          another device. Send us the reference on WhatsApp and we'll pull it up.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={`https://wa.me/${site.phones.primary.raw}?text=${encodeURIComponent(
              `Hi ${site.name}, I'd like to follow up on order ${reference}.`,
            )}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center rounded-full bg-whatsapp px-6 text-[15px] font-semibold text-white"
          >
            Follow up on WhatsApp
          </a>
          <Link
            to="/shop"
            className="inline-flex min-h-12 items-center rounded-full border border-black/10 px-6 text-[15px] font-semibold text-brand-black"
          >
            Back to shop
          </Link>
        </div>
      </div>
    );
  }

  const zone = findZone(order.customer.zoneId);
  const payment = findPayment(order.customer.paymentId);
  const isPickup = zone.id === "pickup";
  const placedAt = new Date(order.placedAt);

  const copyReference = async () => {
    try {
      await navigator.clipboard.writeText(order.reference);
      toast(`Copied ${order.reference}`, "info");
    } catch {
      toast("Couldn't copy — note it down instead", "info");
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-10 sm:px-6 sm:pt-16">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp/10 text-whatsapp"
      >
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M4 12.5l5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>

      <div className="mt-6 text-center">
        <h1 className="text-[28px] font-bold leading-tight tracking-tight text-brand-black sm:text-4xl">
          Order placed — thank you!
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-[15px] text-neutral-500">
          We've opened WhatsApp with your full order. Send that message and our sales desk will
          confirm stock, the final total and payment details.
        </p>

        <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-black/10 bg-neutral-50 px-4 py-3">
          <div className="text-left">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-400">
              Your reference
            </p>
            <p className="text-lg font-bold tracking-tight text-brand-black">{order.reference}</p>
          </div>
          <button
            type="button"
            onClick={copyReference}
            aria-label="Copy order reference"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-neutral-500 shadow-sm transition-colors hover:text-brand-black"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="11" height="11" rx="2" />
              <path d="M5 15V5a2 2 0 0 1 2-2h8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <p className="mt-2 text-[12px] text-neutral-400">
          Placed {placedAt.toLocaleString("en-UG", { dateStyle: "medium", timeStyle: "short" })}
        </p>
      </div>

      {/* If the popup was blocked, this is the fallback. */}
      <a
        href={order.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-7 flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-whatsapp-dark"
      >
        <svg viewBox="0 0 32 32" width="19" height="19" fill="currentColor" aria-hidden="true">
          <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.34.66 4.523 1.804 6.383L4 29l7.79-1.77A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 21.75c-1.99 0-3.85-.55-5.44-1.5l-.39-.23-4.62 1.05 1.08-4.5-.25-.4A9.72 9.72 0 0 1 5.25 15c0-5.93 4.82-10.75 10.75-10.75S26.75 9.07 26.75 15 21.93 24.75 16.004 24.75Z" />
        </svg>
        Open WhatsApp again
      </a>
      <p className="mt-2 text-center text-[12px] text-neutral-400">
        Didn't open automatically? Your browser may have blocked the popup — tap above.
      </p>

      {/* Order detail */}
      <div className="mt-10 overflow-hidden rounded-3xl border border-black/5">
        <h2 className="border-b border-black/5 bg-neutral-50/70 px-5 py-3.5 text-[14px] font-bold tracking-tight text-brand-black">
          What you ordered
        </h2>
        <ul className="divide-y divide-black/5">
          {order.lines.map((line, i) => (
            <li key={`${line.name}-${i}`} className="flex items-start justify-between gap-4 px-5 py-4">
              <div className="min-w-0">
                <p className="text-[14px] font-semibold text-brand-black">
                  {line.qty} × {line.name}
                </p>
                <p className="mt-0.5 text-[12px] text-neutral-500">
                  {line.condition} · {line.spec}
                </p>
                <p className="mt-0.5 text-[12px] text-neutral-400">
                  {formatUGX(line.unitPrice)} each
                </p>
              </div>
              <span className="shrink-0 text-[14px] font-bold tabular-nums text-brand-black">
                {formatUGX(line.lineTotal)}
              </span>
            </li>
          ))}
        </ul>

        <dl className="flex flex-col gap-2.5 border-t border-black/5 bg-neutral-50/70 px-5 py-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-neutral-500">Subtotal</dt>
            <dd className="font-semibold tabular-nums text-brand-black">
              {formatUGX(order.totals.subtotal)}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-neutral-500">{isPickup ? "Collection" : "Delivery"}</dt>
            <dd className="font-semibold tabular-nums text-brand-black">
              {order.totals.deliveryFee === 0 ? "Free" : formatUGX(order.totals.deliveryFee)}
            </dd>
          </div>
          {order.totals.savings > 0 && (
            <div className="flex justify-between">
              <dt className="text-neutral-500">You saved</dt>
              <dd className="font-semibold tabular-nums text-brand-red">
                {formatUGX(order.totals.savings)}
              </dd>
            </div>
          )}
          <div className="mt-1 flex items-baseline justify-between border-t border-black/10 pt-3">
            <dt className="text-[15px] font-bold text-brand-black">Total</dt>
            <dd className="text-xl font-bold tracking-tight tabular-nums text-brand-black">
              {formatUGX(order.totals.total)}
            </dd>
          </div>
        </dl>
      </div>

      {/* Fulfilment detail */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <InfoCard title={isPickup ? "Collection" : "Delivery"}>
          <p className="font-medium text-brand-black">{zone.label}</p>
          <p className="mt-0.5">{zone.eta}</p>
          <p className="mt-2 text-neutral-500">
            {isPickup ? site.address : order.customer.address}
          </p>
        </InfoCard>

        <InfoCard title="Payment">
          <p className="font-medium text-brand-black">{payment.label}</p>
          <p className="mt-0.5">{payment.hint}</p>
          <p className="mt-2 text-neutral-500">Nothing has been charged yet.</p>
        </InfoCard>

        <InfoCard title="Contact">
          <p className="font-medium text-brand-black">{order.customer.name}</p>
          <p className="mt-0.5">{order.customer.phone}</p>
        </InfoCard>

        <InfoCard title="Our shop">
          <p className="font-medium text-brand-black">{site.hours}</p>
          <a
            href={telLink(site.phones.primary.number)}
            className="mt-1 block font-medium text-brand-red"
          >
            {site.phones.primary.number}
          </a>
        </InfoCard>

        {order.customer.notes.trim() && (
          <InfoCard title="Your notes" className="sm:col-span-2">
            <p>{order.customer.notes}</p>
          </InfoCard>
        )}
      </div>

      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link
          to="/shop"
          className="inline-flex min-h-12 items-center rounded-full bg-brand-red px-6 text-[15px] font-semibold text-white transition-colors hover:bg-brand-red-dark"
        >
          Continue shopping
        </Link>
        <Link
          to="/"
          className="inline-flex min-h-12 items-center rounded-full border border-black/10 px-6 text-[15px] font-semibold text-brand-black transition-colors hover:border-brand-red hover:text-brand-red"
        >
          Back home
        </Link>
      </div>

      <p className="mt-6 text-center text-[12px] text-neutral-400">
        Keep reference <strong className="font-semibold text-neutral-500">{order.reference}</strong>{" "}
        handy — quote it whenever you contact us about this order.
      </p>
    </div>
  );
}

function InfoCard({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl border border-black/5 p-4 text-[13px] text-neutral-600 ${className}`}>
      <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-400">{title}</p>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}
