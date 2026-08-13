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

export function whatsappLink(message: string, raw: string = site.phones.primary.raw) {
  return `https://wa.me/${raw}?text=${encodeURIComponent(message)}`;
}

export function telLink(number: string) {
  return `tel:${number.replace(/\s+/g, "")}`;
}
