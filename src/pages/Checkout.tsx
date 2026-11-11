import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../store/cart";
import { deliveryZones, paymentMethods, site } from "../data/site";
import { formatUGX, orderReference, pluralise } from "../lib/format";
import {
  buildOrderMessage,
  computeTotals,
  findZone,
  orderWhatsappLink,
  type CustomerDetails,
} from "../lib/order";
import { savePlacedOrder, type PlacedOrder } from "../lib/placedOrder";
import Picture from "../components/Picture";

type FieldErrors = Partial<Record<"name" | "phone" | "address", string>>;

const PICKUP_ZONE_ID = "pickup";

function validate(customer: CustomerDetails): FieldErrors {
  const errors: FieldErrors = {};

  if (customer.name.trim().length < 2) {
    errors.name = "Please enter the name we should ask for on delivery.";
  }

  const digits = customer.phone.replace(/\D/g, "");
  if (digits.length < 9) {
    errors.phone = "Enter a reachable number, e.g. 0752 186467.";
  }

  if (customer.zoneId !== PICKUP_ZONE_ID && customer.address.trim().length < 6) {
    errors.address = "Add a landmark or street so our rider can find you.";
  }

  return errors;
}

export default function Checkout() {
  const navigate = useNavigate();
  const { items, count, subtotal, clear } = useCart();

  const [customer, setCustomer] = useState<CustomerDetails>({
    name: "",
    phone: "",
    zoneId: deliveryZones[1].id,
    address: "",
    paymentId: paymentMethods[0].id,
    notes: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const totals = useMemo(() => computeTotals(items, customer.zoneId), [items, customer.zoneId]);
  const zone = findZone(customer.zoneId);
  const isPickup = customer.zoneId === PICKUP_ZONE_ID;

  const set = <K extends keyof CustomerDetails>(key: K, value: CustomerDetails[K]) => {
    setCustomer((prev) => ({ ...prev, [key]: value }));
    if (submitted) setErrors(validate({ ...customer, [key]: value }));
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 pb-24 pt-16 text-center sm:px-6 sm:pt-20">
        <h1 className="text-3xl font-bold tracking-tight text-brand-black sm:text-4xl">
          Nothing to check out
        </h1>
        <p className="mt-3 text-neutral-500">
          Your cart is empty. Add a device and we'll get your order moving.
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

  const placeOrder = () => {
    setSubmitted(true);
    const found = validate(customer);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(`field-${Object.keys(found)[0]}`)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }

    const reference = orderReference();
    const message = buildOrderMessage({ reference, items, totals, customer });
    const whatsappUrl = orderWhatsappLink(message);

    const order: PlacedOrder = {
      reference,
      placedAt: new Date().toISOString(),
      lines: items.map((item) => ({
        name: item.product.name,
        condition: item.product.condition,
        spec: item.product.spec,
        unitPrice: item.product.price,
        qty: item.qty,
        lineTotal: item.lineTotal,
      })),
      totals,
      customer,
      whatsappUrl,
    };

    savePlacedOrder(order);
    // Hand the order to the sales desk, then show the confirmation either way.
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    clear();
    navigate(`/order/${reference}`, { state: order });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-40 pt-8 sm:px-6 sm:pt-14 lg:pb-24">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-neutral-400">
        <Link to="/cart" className="transition-colors hover:text-brand-black">
          Cart
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-brand-charcoal">Checkout</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-brand-black sm:text-4xl">
        Checkout
      </h1>
      <p className="mt-2 max-w-xl text-sm text-neutral-500">
        Fill this in once and we'll send the full order straight to our sales desk on WhatsApp — no
        account needed. We confirm stock and the final total before you pay anything.
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-start lg:gap-12">
        <div className="flex flex-col gap-8">
          {/* 1. Contact */}
          <Section step={1} title="Who are we delivering to?">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                id="field-name"
                label="Full name"
                error={errors.name}
                input={
                  <input
                    type="text"
                    autoComplete="name"
                    value={customer.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="e.g. Derrick Nabirano"
                    className={inputClass(errors.name)}
                  />
                }
              />
              <Field
                id="field-phone"
                label="Phone / WhatsApp number"
                error={errors.phone}
                hint="We'll confirm your order on this number."
                input={
                  <input
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={customer.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder="0752 186467"
                    className={inputClass(errors.phone)}
                  />
                }
              />
            </div>
          </Section>

          {/* 2. Delivery */}
          <Section step={2} title="How would you like to get it?">
            <div className="flex flex-col gap-2.5">
              {deliveryZones.map((option) => {
                const active = customer.zoneId === option.id;
                return (
                  <label
                    key={option.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
                      active
                        ? "border-brand-red bg-brand-red/[0.04]"
                        : "border-black/10 hover:border-black/20"
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery-zone"
                      value={option.id}
                      checked={active}
                      onChange={() => set("zoneId", option.id)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-brand-red"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-semibold text-brand-black">
                        {option.label}
                      </span>
                      <span className="mt-0.5 block text-[12px] text-neutral-500">{option.eta}</span>
                    </span>
                    <span
                      className={`shrink-0 text-[13px] font-bold tabular-nums ${
                        option.fee === 0 ? "text-whatsapp" : "text-brand-black"
                      }`}
                    >
                      {option.fee === 0 ? "Free" : formatUGX(option.fee)}
                    </span>
                  </label>
                );
              })}
            </div>

            {isPickup ? (
              <div className="mt-4 rounded-2xl bg-neutral-50 p-4 text-[13px] text-neutral-600">
                <p className="font-semibold text-brand-black">Collect from our shop</p>
                <p className="mt-1">{site.address}</p>
                <p className="mt-1 text-neutral-500">{site.hours}</p>
              </div>
            ) : (
              <div className="mt-4">
                <Field
                  id="field-address"
                  label="Delivery address"
                  error={errors.address}
                  hint="Street, building or a nearby landmark works best."
                  input={
                    <textarea
                      rows={3}
                      autoComplete="street-address"
                      value={customer.address}
                      onChange={(e) => set("address", e.target.value)}
                      placeholder="e.g. Ntinda, Plot 14 Kigoowa Road, near Capital Shoppers"
                      className={`${inputClass(errors.address)} resize-none`}
                    />
                  }
                />
              </div>
            )}
          </Section>

          {/* 3. Payment */}
          <Section step={3} title="How would you like to pay?">
            <div className="grid gap-2.5 sm:grid-cols-2">
              {paymentMethods.map((method) => {
                const active = customer.paymentId === method.id;
                return (
                  <label
                    key={method.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
                      active
                        ? "border-brand-red bg-brand-red/[0.04]"
                        : "border-black/10 hover:border-black/20"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment-method"
                      value={method.id}
                      checked={active}
                      onChange={() => set("paymentId", method.id)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-brand-red"
                    />
                    <span className="min-w-0">
                      <span className="block text-[14px] font-semibold text-brand-black">
                        {method.label}
                      </span>
                      <span className="mt-0.5 block text-[12px] text-neutral-500">
                        {method.hint}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
            <p className="mt-3 text-[12px] text-neutral-400">
              No payment is taken on this site. We send you the payment details on WhatsApp once
              stock is confirmed.
            </p>
          </Section>

          {/* 4. Notes */}
          <Section step={4} title="Anything else we should know?">
            <Field
              id="field-notes"
              label="Order notes (optional)"
              input={
                <textarea
                  rows={3}
                  value={customer.notes}
                  onChange={(e) => set("notes", e.target.value)}
                  placeholder="Colour preference, gift wrapping, delivery time window…"
                  className={`${inputClass()} resize-none`}
                />
              }
            />
          </Section>
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-20">
          <div className="rounded-3xl border border-black/5 bg-neutral-50/70 p-5 sm:p-6">
            <div className="flex items-baseline justify-between">
              <h2 className="text-[15px] font-bold tracking-tight text-brand-black">
                Order summary
              </h2>
              <Link
                to="/cart"
                className="text-[12px] font-semibold text-brand-red underline-offset-4 hover:underline"
              >
                Edit
              </Link>
            </div>

            <ul className="mt-4 flex flex-col gap-3.5">
              {items.map((item) => (
                <li key={item.product.id} className="flex items-center gap-3">
                  <Picture
                    src={item.product.image}
                    webpSrc={item.product.imageWebp}
                    alt={item.product.name}
                    className="h-12 w-12 shrink-0 rounded-xl bg-neutral-100 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-brand-black">
                      {item.product.name}
                    </p>
                    <p className="text-[11px] text-neutral-500">
                      {item.qty} × {formatUGX(item.product.price)}
                    </p>
                  </div>
                  <span className="shrink-0 text-[13px] font-bold tabular-nums text-brand-black">
                    {formatUGX(item.lineTotal)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-5 flex flex-col gap-2.5 border-t border-black/5 pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-neutral-500">
                  Subtotal ({count} {pluralise(count, "item")})
                </dt>
                <dd className="font-semibold tabular-nums text-brand-black">
                  {formatUGX(subtotal)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="min-w-0 text-neutral-500">
                  {isPickup ? "Collection" : "Delivery"}
                  <span className="block truncate text-[11px] text-neutral-400">{zone.label}</span>
                </dt>
                <dd
                  className={`shrink-0 font-semibold tabular-nums ${
                    totals.deliveryFee === 0 ? "text-whatsapp" : "text-brand-black"
                  }`}
                >
                  {totals.deliveryFee === 0 ? "Free" : formatUGX(totals.deliveryFee)}
                </dd>
              </div>
              {totals.savings > 0 && (
                <div className="flex justify-between">
                  <dt className="text-neutral-500">You save</dt>
                  <dd className="font-semibold tabular-nums text-brand-red">
                    −{formatUGX(totals.savings)}
                  </dd>
                </div>
              )}
            </dl>

            <div className="mt-4 flex items-baseline justify-between border-t border-black/5 pt-4">
              <span className="text-sm font-semibold text-brand-black">Total</span>
              <span className="text-2xl font-bold tracking-tight tabular-nums text-brand-black">
                {formatUGX(totals.total)}
              </span>
            </div>

            <button
              type="button"
              onClick={placeOrder}
              className="mt-5 hidden min-h-12 w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 text-[15px] font-semibold text-white transition-colors hover:bg-whatsapp-dark lg:flex"
            >
              <svg viewBox="0 0 32 32" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.34.66 4.523 1.804 6.383L4 29l7.79-1.77A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 21.75c-1.99 0-3.85-.55-5.44-1.5l-.39-.23-4.62 1.05 1.08-4.5-.25-.4A9.72 9.72 0 0 1 5.25 15c0-5.93 4.82-10.75 10.75-10.75S26.75 9.07 26.75 15 21.93 24.75 16.004 24.75Z" />
              </svg>
              Place order on WhatsApp
            </button>

            <p className="mt-3 hidden text-center text-[11px] leading-relaxed text-neutral-400 lg:block">
              Opens WhatsApp with your order pre-filled. You still get a confirmation page with your
              reference number.
            </p>
          </div>
        </aside>
      </div>

      {/* Sticky mobile place-order bar */}
      <div className="fixed inset-x-0 bottom-[calc(3.9rem+env(safe-area-inset-bottom))] z-30 border-t border-black/5 bg-white/95 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] text-neutral-500">Total incl. {isPickup ? "pickup" : "delivery"}</p>
            <p className="truncate text-[17px] font-bold tabular-nums text-brand-black">
              {formatUGX(totals.total)}
            </p>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={placeOrder}
            className="flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-whatsapp px-5 text-[14px] font-semibold text-white"
          >
            <svg viewBox="0 0 32 32" width="17" height="17" fill="currentColor" aria-hidden="true">
              <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.34.66 4.523 1.804 6.383L4 29l7.79-1.77A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 21.75c-1.99 0-3.85-.55-5.44-1.5l-.39-.23-4.62 1.05 1.08-4.5-.25-.4A9.72 9.72 0 0 1 5.25 15c0-5.93 4.82-10.75 10.75-10.75S26.75 9.07 26.75 15 21.93 24.75 16.004 24.75Z" />
            </svg>
            Place order
          </motion.button>
        </div>
      </div>
    </div>
  );
}

function inputClass(error?: string) {
  return `w-full rounded-2xl border bg-white px-4 py-3 text-[15px] text-brand-black outline-none transition-colors placeholder:text-neutral-400 ${
    error ? "border-brand-red" : "border-black/10 focus:border-brand-red"
  }`;
}

function Section({
  step,
  title,
  children,
}: {
  step: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="flex items-center gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-black text-[12px] font-bold text-white">
          {step}
        </span>
        <h2 className="text-[17px] font-bold tracking-tight text-brand-black sm:text-xl">
          {title}
        </h2>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Field({
  id,
  label,
  input,
  error,
  hint,
}: {
  id: string;
  label: string;
  input: React.ReactNode;
  error?: string;
  hint?: string;
}) {
  return (
    <div id={id}>
      <label className="flex flex-col gap-1.5">
        <span className="text-[13px] font-semibold text-brand-charcoal">{label}</span>
        {input}
      </label>
      {error ? (
        <p className="mt-1.5 text-[12px] font-medium text-brand-red">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-[12px] text-neutral-400">{hint}</p>
      ) : null}
    </div>
  );
}
