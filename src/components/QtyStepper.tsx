/** Minus / count / plus control. Buttons are 40px+ for comfortable thumb taps. */
export default function QtyStepper({
  qty,
  max,
  onChange,
  size = "md",
  label = "Quantity",
}: {
  qty: number;
  max: number;
  onChange: (qty: number) => void;
  size?: "sm" | "md";
  label?: string;
}) {
  const btn =
    size === "sm"
      ? "h-9 w-9 text-base"
      : "h-11 w-11 text-lg";
  const box = size === "sm" ? "min-w-8 text-sm" : "min-w-10 text-base";

  return (
    <div
      className="inline-flex items-center rounded-full border border-black/10 bg-white"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => onChange(qty - 1)}
        disabled={qty <= 1}
        aria-label="Decrease quantity"
        className={`flex items-center justify-center rounded-full text-brand-black transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:text-neutral-300 disabled:hover:bg-transparent ${btn}`}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14" strokeLinecap="round" />
        </svg>
      </button>
      <span
        aria-live="polite"
        className={`text-center font-semibold tabular-nums text-brand-black ${box}`}
      >
        {qty}
      </span>
      <button
        type="button"
        onClick={() => onChange(qty + 1)}
        disabled={qty >= max}
        aria-label="Increase quantity"
        className={`flex items-center justify-center rounded-full text-brand-black transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:text-neutral-300 disabled:hover:bg-transparent ${btn}`}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
