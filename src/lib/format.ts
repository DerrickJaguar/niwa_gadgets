/** Formats whole shillings as "UGX 2,450,000". */
export function formatUGX(amount: number): string {
  return `UGX ${Math.round(amount).toLocaleString("en-UG")}`;
}

/** Compact form for tight spots: "UGX 2.45M", "UGX 85K". */
export function formatUGXShort(amount: number): string {
  if (amount >= 1_000_000) {
    const millions = amount / 1_000_000;
    return `UGX ${millions.toFixed(millions < 10 ? 2 : 1).replace(/\.0+$/, "")}M`;
  }
  if (amount >= 1_000) return `UGX ${Math.round(amount / 1_000)}K`;
  return formatUGX(amount);
}

const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** Human-readable order reference, e.g. "NG-8F3K2". Ambiguous chars excluded. */
export function orderReference(): string {
  let out = "";
  for (let i = 0; i < 5; i += 1) {
    out += REF_ALPHABET[Math.floor(Math.random() * REF_ALPHABET.length)];
  }
  return `NG-${out}`;
}

export function pluralise(count: number, singular: string, plural = `${singular}s`): string {
  return count === 1 ? singular : plural;
}
