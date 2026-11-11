import type { CustomerDetails, OrderTotals } from "./order";

const STORAGE_KEY = "niwa-last-order";

export interface PlacedOrderLine {
  name: string;
  condition: string;
  spec: string;
  unitPrice: number;
  qty: number;
  lineTotal: number;
}

export interface PlacedOrder {
  reference: string;
  placedAt: string;
  lines: PlacedOrderLine[];
  totals: OrderTotals;
  customer: CustomerDetails;
  whatsappUrl: string;
}

/**
 * The confirmation page needs the order after the cart has been emptied, and it
 * should survive a refresh — so we stash a snapshot for the session.
 */
export function savePlacedOrder(order: PlacedOrder): void {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(order));
  } catch {
    // Confirmation still renders from router state if storage is unavailable.
  }
}

export function readPlacedOrder(reference?: string): PlacedOrder | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PlacedOrder;
    if (reference && parsed.reference !== reference) return null;
    return parsed;
  } catch {
    return null;
  }
}
