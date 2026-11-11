import { LOW_STOCK_THRESHOLD, type ProductCondition } from "../data/products";

/** Neon-gold for Brand New, slate-silver for UK-Used — instant state read. */
export function ConditionBadge({
  condition,
  className = "",
}: {
  condition: ProductCondition;
  className?: string;
}) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide shadow-sm ${
        condition === "Brand New"
          ? "bg-gradient-to-r from-amber-300 to-yellow-500 text-amber-950"
          : "bg-gradient-to-r from-slate-200 to-slate-400 text-slate-800"
      } ${className}`}
    >
      {condition === "Brand New" ? "Brand New" : "Premium UK-Used"}
    </span>
  );
}

/** The #1 filter metric for used-device buyers, so it gets its own chip. */
export function BatteryBadge({ health, className = "" }: { health: number; className?: string }) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ${className}`}
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="2" y="7" width="18" height="10" rx="2" />
        <path d="M22 10v4" strokeLinecap="round" />
        <path d="M6 12h8" strokeLinecap="round" />
      </svg>
      {health}% Battery Health
    </span>
  );
}

export function StockNote({ stock, className = "" }: { stock: number; className?: string }) {
  if (stock === 0) {
    return (
      <span className={`text-[12px] font-semibold text-neutral-400 ${className}`}>Sold out</span>
    );
  }
  if (stock <= LOW_STOCK_THRESHOLD) {
    return (
      <span className={`inline-flex items-center gap-1.5 text-[12px] font-semibold text-brand-red ${className}`}>
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-red opacity-70" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-red" />
        </span>
        Only {stock} left
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-1.5 text-[12px] font-semibold text-emerald-600 ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
      In stock
    </span>
  );
}

export function Rating({
  value,
  count,
  className = "",
}: {
  value: number;
  count: number;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <svg
            key={i}
            width="13"
            height="13"
            viewBox="0 0 24 24"
            className={i < Math.round(value) ? "text-amber-400" : "text-neutral-200"}
            fill="currentColor"
          >
            <path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.6l-5.9 3.1 1.2-6.6L2.5 9.5l6.6-.9L12 2.5Z" />
          </svg>
        ))}
      </span>
      <span className="text-[12px] font-medium text-neutral-500">
        {value.toFixed(1)}{" "}
        <span className="text-neutral-400">({count})</span>
      </span>
    </span>
  );
}
