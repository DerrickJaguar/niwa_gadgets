export type ProductCategory = "Smartphones" | "Computers & Laptops" | "Tech Accessories";
export type ProductCondition = "Brand New" | "UK-Used";
export type ProductBadge = "New" | "Best Seller";

export interface ProductImage {
  src: string;
  webp?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  condition: ProductCondition;
  /** Short one-line summary shown on cards. */
  spec: string;
  /** Primary image (first gallery frame). */
  image: string;
  imageWebp?: string;
  /** Swipeable gallery frames for the product page. */
  images: ProductImage[];
  badge?: ProductBadge;
  /**
   * Price in UGX (whole shillings).
   *
   * NOTE: all prices below are PLACEHOLDERS seeded to make the cart and
   * checkout math work. Replace them with Niwa Gadgets' real shop prices
   * before going live — this file is the single source of truth.
   */
  price: number;
  /** Optional "was" price in UGX; renders a strikethrough + savings badge. */
  compareAtPrice?: number;
  /** Units on hand. 0 renders as sold out; <= LOW_STOCK_THRESHOLD warns. */
  stock: number;
  batteryHealth?: number;
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  warranty: string;
  rating: number;
  reviewCount: number;
}

import iphoneBoxes from "../assets/images/iphone-boxes.jpg";
import iphoneBoxesWebp from "../assets/images/iphone-boxes.webp";
import macbooks from "../assets/images/macbooks.jpg";
import macbooksWebp from "../assets/images/macbooks.webp";
import gift from "../assets/images/gift.jpg";
import giftWebp from "../assets/images/gift.webp";
import phoneMockup from "../assets/images/phone-mockup.jpg";
import phoneMockupWebp from "../assets/images/phone-mockup.webp";
import chargerCable from "../assets/images/charger-cable.jpg";
import chargerCableWebp from "../assets/images/charger-cable.webp";
import earbuds from "../assets/images/earbuds.jpg";
import earbudsWebp from "../assets/images/earbuds.webp";
import samsungGalaxy from "../assets/images/samsung-galaxy.jpg";
import samsungGalaxyWebp from "../assets/images/samsung-galaxy.webp";
import googlePixel from "../assets/images/google-pixel.jpg";
import googlePixelWebp from "../assets/images/google-pixel.webp";
import dellLaptop from "../assets/images/dell-laptop.jpg";
import dellLaptopWebp from "../assets/images/dell-laptop.webp";
import hpLaptop from "../assets/images/hp-laptop.jpg";
import hpLaptopWebp from "../assets/images/hp-laptop.webp";
import laptopStock from "../assets/images/laptop-stock.jpg";
import laptopStockWebp from "../assets/images/laptop-stock.webp";

/** At or below this many units we show an urgency hint on the product. */
export const LOW_STOCK_THRESHOLD = 3;

const img = (src: string, webp: string): ProductImage => ({ src, webp });

export const products: Product[] = [
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    category: "Smartphones",
    condition: "Brand New",
    spec: "256GB · Sealed box",
    image: iphoneBoxes,
    imageWebp: iphoneBoxesWebp,
    images: [img(iphoneBoxes, iphoneBoxesWebp), img(phoneMockup, phoneMockupWebp)],
    badge: "New",
    price: 5_200_000,
    compareAtPrice: 5_600_000,
    stock: 4,
    description:
      "Sealed-box iPhone 15 Pro Max with the titanium frame, A17 Pro chip and the 48MP Pro camera system. Supplied with full Apple accessories and activated in-store with you so you leave knowing everything works.",
    highlights: [
      "Factory sealed, never opened",
      "Apple 1-year international warranty",
      "Free screen protector + case fitted in-store",
    ],
    specs: [
      { label: "Storage", value: "256GB" },
      { label: "Display", value: '6.7" Super Retina XDR, 120Hz' },
      { label: "Chip", value: "A17 Pro" },
      { label: "Rear camera", value: "48MP + 12MP ultra wide + 12MP tele" },
      { label: "Network", value: "5G · Dual SIM (nano + eSIM)" },
      { label: "Box contents", value: "Phone, USB-C cable, documentation" },
    ],
    warranty: "1 year Apple warranty",
    rating: 4.9,
    reviewCount: 38,
  },
  {
    id: "iphone-14",
    name: "iPhone 14",
    brand: "Apple",
    category: "Smartphones",
    condition: "UK-Used",
    spec: "128GB · Clean Stock verified",
    image: phoneMockup,
    imageWebp: phoneMockupWebp,
    images: [img(phoneMockup, phoneMockupWebp), img(iphoneBoxes, iphoneBoxesWebp)],
    price: 2_450_000,
    compareAtPrice: 2_750_000,
    stock: 3,
    batteryHealth: 91,
    description:
      "Premium UK-used iPhone 14 in excellent cosmetic condition. iCloud clean, blacklist checked and battery health verified at 91% before it reaches the shelf. Comes with a fresh charging cable and adapter.",
    highlights: [
      "91% battery health, verified in-store",
      "iCloud unlocked & blacklist checked",
      "30-day Niwa Gadgets functionality warranty",
    ],
    specs: [
      { label: "Storage", value: "128GB" },
      { label: "Battery health", value: "91%" },
      { label: "Display", value: '6.1" Super Retina XDR' },
      { label: "Chip", value: "A15 Bionic" },
      { label: "Condition grade", value: "A — minimal signs of use" },
      { label: "Network", value: "5G · Fully unlocked" },
    ],
    warranty: "30-day shop warranty",
    rating: 4.7,
    reviewCount: 52,
  },
  {
    id: "samsung-galaxy-s24",
    name: "Samsung Galaxy S24",
    brand: "Samsung",
    category: "Smartphones",
    condition: "Brand New",
    spec: "256GB · Sealed box",
    image: samsungGalaxy,
    imageWebp: samsungGalaxyWebp,
    images: [img(samsungGalaxy, samsungGalaxyWebp), img(phoneMockup, phoneMockupWebp)],
    badge: "New",
    price: 3_650_000,
    stock: 6,
    description:
      "Sealed Galaxy S24 with Galaxy AI, a brilliant 120Hz display and all-day battery. Great pick if you want flagship performance and a camera that handles Kampala night shots well.",
    highlights: [
      "Factory sealed with Samsung Uganda warranty",
      "Galaxy AI features included",
      "Free data transfer from your old phone",
    ],
    specs: [
      { label: "Storage", value: "256GB" },
      { label: "RAM", value: "8GB" },
      { label: "Display", value: '6.2" Dynamic AMOLED 2X, 120Hz' },
      { label: "Chip", value: "Exynos 2400" },
      { label: "Rear camera", value: "50MP + 12MP ultra wide + 10MP tele" },
      { label: "Network", value: "5G · Dual SIM" },
    ],
    warranty: "1 year Samsung warranty",
    rating: 4.8,
    reviewCount: 24,
  },
  {
    id: "google-pixel-9",
    name: "Google Pixel 9",
    brand: "Google",
    category: "Smartphones",
    condition: "Brand New",
    spec: "128GB · Sealed box",
    image: googlePixel,
    imageWebp: googlePixelWebp,
    images: [img(googlePixel, googlePixelWebp), img(phoneMockup, phoneMockupWebp)],
    badge: "New",
    price: 2_950_000,
    stock: 2,
    description:
      "Sealed Pixel 9 with the Tensor G4 chip and the computational photography Pixels are known for. Seven years of Android and security updates straight from Google.",
    highlights: [
      "7 years of OS & security updates",
      "Best-in-class point-and-shoot camera",
      "Clean Android, zero bloatware",
    ],
    specs: [
      { label: "Storage", value: "128GB" },
      { label: "RAM", value: "12GB" },
      { label: "Display", value: '6.3" Actua OLED, 120Hz' },
      { label: "Chip", value: "Google Tensor G4" },
      { label: "Rear camera", value: "50MP + 48MP ultra wide" },
      { label: "Network", value: "5G · eSIM + nano SIM" },
    ],
    warranty: "1 year warranty",
    rating: 4.8,
    reviewCount: 17,
  },
  {
    id: "macbook-pro",
    name: "MacBook Pro",
    brand: "Apple",
    category: "Computers & Laptops",
    condition: "Brand New",
    spec: "M-series · Sealed box",
    image: macbooks,
    imageWebp: macbooksWebp,
    images: [img(macbooks, macbooksWebp), img(laptopStock, laptopStockWebp)],
    badge: "Best Seller",
    price: 7_400_000,
    compareAtPrice: 7_900_000,
    stock: 3,
    description:
      "Sealed M-series MacBook Pro — the machine we sell most to designers, editors and developers in Kampala. Liquid Retina XDR display, silent under load, and genuinely all-day battery.",
    highlights: [
      "Factory sealed with Apple warranty",
      "Free macOS setup & data migration",
      "Our best-selling laptop three months running",
    ],
    specs: [
      { label: "Chip", value: "Apple M-series (8-core CPU)" },
      { label: "Memory", value: "16GB unified" },
      { label: "Storage", value: "512GB SSD" },
      { label: "Display", value: '14" Liquid Retina XDR, 120Hz' },
      { label: "Ports", value: "3× Thunderbolt 4, HDMI, SDXC, MagSafe 3" },
      { label: "Battery", value: "Up to 18 hours" },
    ],
    warranty: "1 year Apple warranty",
    rating: 5,
    reviewCount: 41,
  },
  {
    id: "dell-laptop",
    name: "Dell XPS Ultrabook",
    brand: "Dell",
    category: "Computers & Laptops",
    condition: "UK-Used",
    spec: "Core i7 · SSD upgraded",
    image: dellLaptop,
    imageWebp: dellLaptopWebp,
    images: [img(dellLaptop, dellLaptopWebp), img(laptopStock, laptopStockWebp)],
    price: 2_250_000,
    compareAtPrice: 2_600_000,
    stock: 2,
    batteryHealth: 87,
    description:
      "UK-used Dell XPS with a Core i7 and an SSD we upgraded in-house. Fully serviced, cleaned and stress-tested. A strong value pick for office work, accounting and university coursework.",
    highlights: [
      "SSD upgraded by our technicians",
      "87% battery health",
      "Windows 11 Pro pre-installed & activated",
    ],
    specs: [
      { label: "Processor", value: "Intel Core i7 (10th gen)" },
      { label: "Memory", value: "16GB DDR4" },
      { label: "Storage", value: "512GB NVMe SSD (upgraded)" },
      { label: "Display", value: '13.3" FHD InfinityEdge' },
      { label: "Battery health", value: "87%" },
      { label: "Condition grade", value: "A — light wear on base" },
    ],
    warranty: "3-month shop warranty",
    rating: 4.6,
    reviewCount: 29,
  },
  {
    id: "hp-laptop",
    name: "HP Spectre x360",
    brand: "HP",
    category: "Computers & Laptops",
    condition: "UK-Used",
    spec: "Core i5 · Full HD touch",
    image: hpLaptop,
    imageWebp: hpLaptopWebp,
    images: [img(hpLaptop, hpLaptopWebp), img(laptopStock, laptopStockWebp)],
    price: 1_850_000,
    stock: 4,
    batteryHealth: 84,
    description:
      "UK-used HP Spectre x360 convertible — folds flat into a tablet, touchscreen, and light enough to carry all day. Serviced and tested across every hinge position before sale.",
    highlights: [
      "360° convertible touchscreen",
      "84% battery health",
      "Includes original HP charger",
    ],
    specs: [
      { label: "Processor", value: "Intel Core i5 (11th gen)" },
      { label: "Memory", value: "8GB DDR4" },
      { label: "Storage", value: "256GB NVMe SSD" },
      { label: "Display", value: '13.3" FHD touch, 360° hinge' },
      { label: "Battery health", value: "84%" },
      { label: "Condition grade", value: "B+ — minor cosmetic marks" },
    ],
    warranty: "3-month shop warranty",
    rating: 4.5,
    reviewCount: 18,
  },
  {
    id: "gift-bundle",
    name: "Gadget Gift Bundle",
    brand: "Niwa Gadgets",
    category: "Tech Accessories",
    condition: "Brand New",
    spec: "Curated tech gift box",
    image: gift,
    imageWebp: giftWebp,
    images: [img(gift, giftWebp), img(earbuds, earbudsWebp)],
    price: 180_000,
    stock: 12,
    description:
      "A ready-to-give box of everyday tech: wireless earbuds, a fast charger with cable, and a power bank, wrapped and card-ready. Our most requested birthday and staff-appreciation gift.",
    highlights: [
      "Gift wrapped free of charge",
      "Handwritten card on request",
      "Mix and match the contents — just ask",
    ],
    specs: [
      { label: "Includes", value: "Earbuds, fast charger, cable, power bank" },
      { label: "Power bank", value: "10,000mAh" },
      { label: "Packaging", value: "Branded gift box + ribbon" },
      { label: "Personalisation", value: "Free card, optional name tag" },
    ],
    warranty: "6-month warranty on electronics",
    rating: 4.9,
    reviewCount: 33,
  },
  {
    id: "charger-cable",
    name: "Fast Charger & Cable",
    brand: "Universal",
    category: "Tech Accessories",
    condition: "Brand New",
    spec: "Original & compatible options",
    image: chargerCable,
    imageWebp: chargerCableWebp,
    images: [img(chargerCable, chargerCableWebp)],
    price: 45_000,
    compareAtPrice: 60_000,
    stock: 40,
    description:
      "Fast-charging adapter and cable sets for iPhone, Samsung and USB-C laptops. We stock both original and high-quality compatible options — tell us your device and we'll match the right wattage.",
    highlights: [
      "20W–65W options in stock",
      "Original or compatible, your call",
      "Tested on your device before you pay",
    ],
    specs: [
      { label: "Output", value: "20W / 30W / 45W / 65W options" },
      { label: "Connectors", value: "USB-C to Lightning, USB-C to USB-C" },
      { label: "Cable length", value: "1m (2m available)" },
      { label: "Compatibility", value: "iPhone, Samsung, Pixel, USB-C laptops" },
    ],
    warranty: "3-month replacement warranty",
    rating: 4.4,
    reviewCount: 61,
  },
  {
    id: "wireless-earbuds",
    name: "Wireless Earbuds",
    brand: "Universal",
    category: "Tech Accessories",
    condition: "Brand New",
    spec: "Noise isolating · Charging case",
    image: earbuds,
    imageWebp: earbudsWebp,
    images: [img(earbuds, earbudsWebp), img(gift, giftWebp)],
    price: 85_000,
    compareAtPrice: 110_000,
    stock: 25,
    description:
      "Bluetooth 5.3 earbuds with noise isolation and a pocketable charging case. Pair instantly, take calls clearly on boda rides, and get around 24 hours of total playtime with the case.",
    highlights: [
      "Up to 24h total playtime with case",
      "Noise isolating with clear call mic",
      "Try before you buy, in-store",
    ],
    specs: [
      { label: "Bluetooth", value: "5.3" },
      { label: "Playtime", value: "6h buds · 24h with case" },
      { label: "Charging", value: "USB-C" },
      { label: "Water resistance", value: "IPX4 (sweat resistant)" },
      { label: "Controls", value: "Touch — play, skip, calls, assistant" },
    ],
    warranty: "6-month warranty",
    rating: 4.3,
    reviewCount: 47,
  },
];

export const categories: ProductCategory[] = [
  "Smartphones",
  "Computers & Laptops",
  "Tech Accessories",
];

export const conditions: ProductCondition[] = ["Brand New", "UK-Used"];

export const brands = [...new Set(products.map((p) => p.brand))].sort();

export function getProduct(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return products.find((p) => p.id === id);
}

/** Same category first, then anything else, excluding the product itself. */
export function relatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = products.filter(
    (p) => p.id !== product.id && p.category === product.category,
  );
  const rest = products.filter((p) => p.id !== product.id && p.category !== product.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

export function savingsPercent(product: Product): number | null {
  if (!product.compareAtPrice || product.compareAtPrice <= product.price) return null;
  return Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100);
}
