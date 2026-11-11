export const site = {
  name: "Niwa Gadgets",
  tagline: "Experience It",
  address: "Shop PD117, Pioneer Mall, Kampala Road, Kampala, Uganda",
  hours: "Monday – Sunday, 8:00 AM – 7:00 PM (EAT)",
  phones: {
    primary: { label: "Airtel / WhatsApp", number: "+256 752 186467", raw: "256752186467" },
    secondary: { label: "MTN", number: "+256 782 949542", raw: "256782949542" },
  },
  socials: {
    tiktok: "https://www.tiktok.com/@niwagadgets",
    instagram: "https://www.instagram.com/niwagadgets",
    x: "https://x.com/NiwaGadgets1",
  },
  mapEmbedSrc:
    "https://www.google.com/maps?q=Pioneer+Mall+Kampala+Road+Kampala+Uganda&output=embed",
  mapLink: "https://maps.google.com/?q=Pioneer+Mall+Kampala+Road+Kampala+Uganda",
} as const;

export interface DeliveryZone {
  id: string;
  label: string;
  /** Delivery fee in UGX. 0 = free. */
  fee: number;
  eta: string;
}

/**
 * Delivery options and fees in UGX.
 *
 * NOTE: fees are PLACEHOLDERS — adjust to Niwa Gadgets' real rider rates.
 */
export const deliveryZones: DeliveryZone[] = [
  { id: "pickup", label: "Pick up at Pioneer Mall", fee: 0, eta: "Ready in 1 hour" },
  { id: "cbd", label: "Kampala CBD", fee: 10_000, eta: "Same day, within 3 hours" },
  { id: "kampala-suburbs", label: "Kampala suburbs (Ntinda, Kololo, Bugolobi…)", fee: 15_000, eta: "Same day" },
  { id: "greater-kampala", label: "Greater Kampala (Entebbe, Mukono, Wakiso)", fee: 25_000, eta: "Within 24 hours" },
  { id: "upcountry", label: "Upcountry (bus courier)", fee: 35_000, eta: "1–2 business days" },
];

export interface PaymentMethod {
  id: string;
  label: string;
  hint: string;
}

export const paymentMethods: PaymentMethod[] = [
  { id: "mtn-momo", label: "MTN Mobile Money", hint: "Pay to our MTN line on confirmation" },
  { id: "airtel-money", label: "Airtel Money", hint: "Pay to our Airtel line on confirmation" },
  { id: "cash", label: "Cash", hint: "Pay on delivery or in-store" },
  { id: "bank", label: "Bank transfer", hint: "We'll send account details on WhatsApp" },
];

export function whatsappLink(message: string, raw: string = site.phones.primary.raw) {
  return `https://wa.me/${raw}?text=${encodeURIComponent(message)}`;
}

export function telLink(number: string) {
  return `tel:${number.replace(/\s+/g, "")}`;
}
