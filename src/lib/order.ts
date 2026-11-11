import type { CartItem } from "../store/cart";
import { deliveryZones, paymentMethods, site, whatsappLink } from "../data/site";
import { formatUGX } from "./format";

export interface CustomerDetails {
  name: string;
  phone: string;
  zoneId: string;
  address: string;
  paymentId: string;
  notes: string;
}

export interface OrderTotals {
  subtotal: number;
  deliveryFee: number;
  total: number;
  savings: number;
}

export function findZone(zoneId: string) {
  return deliveryZones.find((zone) => zone.id === zoneId) ?? deliveryZones[0];
}

export function findPayment(paymentId: string) {
  return paymentMethods.find((method) => method.id === paymentId) ?? paymentMethods[0];
}

export function computeTotals(items: CartItem[], zoneId: string): OrderTotals {
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const savings = items.reduce((sum, item) => {
    const was = item.product.compareAtPrice;
    if (!was || was <= item.product.price) return sum;
    return sum + (was - item.product.price) * item.qty;
  }, 0);
  const deliveryFee = items.length > 0 ? findZone(zoneId).fee : 0;
  return { subtotal, deliveryFee, total: subtotal + deliveryFee, savings };
}

/** Builds the plain-text order our sales desk receives on WhatsApp. */
export function buildOrderMessage({
  reference,
  items,
  totals,
  customer,
}: {
  reference: string;
  items: CartItem[];
  totals: OrderTotals;
  customer: CustomerDetails;
}): string {
  const zone = findZone(customer.zoneId);
  const payment = findPayment(customer.paymentId);
  const isPickup = zone.fee === 0 && zone.id === "pickup";

  const lines: string[] = [
    `*NEW ORDER ${reference}*`,
    `_via ${site.name} website_`,
    "",
    "*Items*",
  ];

  items.forEach((item) => {
    lines.push(
      `• ${item.qty}× ${item.product.name} — ${item.product.condition}, ${item.product.spec}`,
      `   ${formatUGX(item.product.price)} each → ${formatUGX(item.lineTotal)}`,
    );
  });

  lines.push(
    "",
    "*Totals*",
    `Subtotal: ${formatUGX(totals.subtotal)}`,
    `${isPickup ? "Collection" : "Delivery"}: ${
      totals.deliveryFee === 0 ? "Free" : formatUGX(totals.deliveryFee)
    } (${zone.label})`,
    `*TOTAL: ${formatUGX(totals.total)}*`,
  );

  if (totals.savings > 0) lines.push(`You saved: ${formatUGX(totals.savings)}`);

  lines.push(
    "",
    "*Customer*",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    isPickup ? `Collecting from: ${site.address}` : `Deliver to: ${customer.address}`,
    `Payment: ${payment.label}`,
  );

  if (customer.notes.trim()) lines.push(`Notes: ${customer.notes.trim()}`);

  lines.push("", "Please confirm availability and the final total. Thank you!");

  return lines.join("\n");
}

/** Short enquiry message for a single product — used by "Ask about this" CTAs. */
export function productEnquiryMessage(name: string, price: number): string {
  return `Hi ${site.name}, I'm interested in the ${name} (listed at ${formatUGX(
    price,
  )}). Is it available and is that still the price?`;
}

export function orderWhatsappLink(message: string): string {
  return whatsappLink(message);
}
