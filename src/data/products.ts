export type ProductCategory = "Smartphones" | "Computers & Laptops" | "Tech Accessories";
export type ProductCondition = "Brand New" | "UK-Used";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  condition: ProductCondition;
  spec: string;
  image: string;
  price?: string;
}

import iphoneBoxes from "../assets/images/iphone-boxes.jpg";
import macbooks from "../assets/images/macbooks.jpg";
import gift from "../assets/images/gift.jpg";

export const products: Product[] = [
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max",
    category: "Smartphones",
    condition: "Brand New",
    spec: "256GB · Sealed box",
    image: iphoneBoxes,
  },
  {
    id: "iphone-14",
    name: "iPhone 14",
    category: "Smartphones",
    condition: "UK-Used",
    spec: "128GB · Clean Stock verified",
    image: iphoneBoxes,
  },
  {
    id: "macbook-pro",
    name: "MacBook Pro",
    category: "Computers & Laptops",
    condition: "Brand New",
    spec: "M-series · Sealed box",
    image: macbooks,
  },
  {
    id: "business-laptop",
    name: "Business Laptop",
    category: "Computers & Laptops",
    condition: "UK-Used",
    spec: "Core i5/i7 · SSD upgraded",
    image: macbooks,
  },
  {
    id: "gift-bundle",
    name: "Gadget Gift Bundle",
    category: "Tech Accessories",
    condition: "Brand New",
    spec: "Curated tech gift box",
    image: gift,
  },
  {
    id: "charger-cable",
    name: "Fast Charger & Cable",
    category: "Tech Accessories",
    condition: "Brand New",
    spec: "Original & compatible options",
    image: gift,
  },
];

export const categories: ProductCategory[] = [
  "Smartphones",
  "Computers & Laptops",
  "Tech Accessories",
];
