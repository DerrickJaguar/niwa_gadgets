export type ProductCategory = "Smartphones" | "Computers & Laptops" | "Tech Accessories";
export type ProductCondition = "Brand New" | "UK-Used";
export type ProductBadge = "New" | "Best Seller";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  condition: ProductCondition;
  spec: string;
  image: string;
  badge?: ProductBadge;
  price?: string;
}

import iphoneBoxes from "../assets/images/iphone-boxes.jpg";
import macbooks from "../assets/images/macbooks.jpg";
import gift from "../assets/images/gift.jpg";
import phoneMockup from "../assets/images/phone-mockup.jpg";
import chargerCable from "../assets/images/charger-cable.jpg";
import earbuds from "../assets/images/earbuds.jpg";
import samsungGalaxy from "../assets/images/samsung-galaxy.jpg";
import googlePixel from "../assets/images/google-pixel.jpg";
import dellLaptop from "../assets/images/dell-laptop.jpg";
import hpLaptop from "../assets/images/hp-laptop.jpg";

export const products: Product[] = [
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    category: "Smartphones",
    condition: "Brand New",
    spec: "256GB · Sealed box",
    image: iphoneBoxes,
    badge: "New",
  },
  {
    id: "iphone-14",
    name: "iPhone 14",
    brand: "Apple",
    category: "Smartphones",
    condition: "UK-Used",
    spec: "128GB · Clean Stock verified",
    image: phoneMockup,
  },
  {
    id: "samsung-galaxy-s24",
    name: "Samsung Galaxy S24",
    brand: "Samsung",
    category: "Smartphones",
    condition: "Brand New",
    spec: "256GB · Sealed box",
    image: samsungGalaxy,
    badge: "New",
  },
  {
    id: "google-pixel-9",
    name: "Google Pixel 9",
    brand: "Google",
    category: "Smartphones",
    condition: "Brand New",
    spec: "128GB · Sealed box",
    image: googlePixel,
    badge: "New",
  },
  {
    id: "macbook-pro",
    name: "MacBook Pro",
    brand: "Apple",
    category: "Computers & Laptops",
    condition: "Brand New",
    spec: "M-series · Sealed box",
    image: macbooks,
    badge: "Best Seller",
  },
  {
    id: "dell-laptop",
    name: "Dell XPS Ultrabook",
    brand: "Dell",
    category: "Computers & Laptops",
    condition: "UK-Used",
    spec: "Core i7 · SSD upgraded",
    image: dellLaptop,
  },
  {
    id: "hp-laptop",
    name: "HP Spectre x360",
    brand: "HP",
    category: "Computers & Laptops",
    condition: "UK-Used",
    spec: "Core i5 · Full HD touch",
    image: hpLaptop,
  },
  {
    id: "gift-bundle",
    name: "Gadget Gift Bundle",
    brand: "Niwa Gadgets",
    category: "Tech Accessories",
    condition: "Brand New",
    spec: "Curated tech gift box",
    image: gift,
  },
  {
    id: "charger-cable",
    name: "Fast Charger & Cable",
    brand: "Universal",
    category: "Tech Accessories",
    condition: "Brand New",
    spec: "Original & compatible options",
    image: chargerCable,
  },
  {
    id: "wireless-earbuds",
    name: "Wireless Earbuds",
    brand: "Universal",
    category: "Tech Accessories",
    condition: "Brand New",
    spec: "Noise isolating · Charging case",
    image: earbuds,
  },
];

export const categories: ProductCategory[] = [
  "Smartphones",
  "Computers & Laptops",
  "Tech Accessories",
];
