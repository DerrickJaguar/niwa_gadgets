import { Link } from "react-router-dom";
import ambassador from "../assets/images/ambassador.jpg";
import ambassadorWebp from "../assets/images/ambassador.webp";
import macbooks from "../assets/images/macbooks.jpg";
import macbooksWebp from "../assets/images/macbooks.webp";
import gift from "../assets/images/gift.jpg";
import giftWebp from "../assets/images/gift.webp";
import Reveal from "./Reveal";
import CountUp from "./CountUp";
import Picture from "./Picture";
import { products, type ProductCategory } from "../data/products";

const tiles: { category: ProductCategory; label: string; image: string; imageWebp: string }[] = [
  { category: "Smartphones", label: "Smartphones", image: ambassador, imageWebp: ambassadorWebp },
  { category: "Computers & Laptops", label: "Laptops", image: macbooks, imageWebp: macbooksWebp },
  { category: "Tech Accessories", label: "Accessories", image: gift, imageWebp: giftWebp },
];

const counts = products.reduce<Record<string, number>>((acc, p) => {
  acc[p.category] = (acc[p.category] ?? 0) + 1;
  return acc;
}, {});

export default function CategoryTiles() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-brand-black sm:text-4xl">Shop by Category</h2>
              <p className="mt-2 text-neutral-500">Everything Niwa Gadgets carries, organized.</p>
            </div>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-5">
          {tiles.map((tile, i) => (
            <Reveal key={tile.category} delay={i * 0.08}>
              <Link
                to={`/shop?category=${encodeURIComponent(tile.category)}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-neutral-900 shadow-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-2xl sm:aspect-[3/4]"
              >
                <Picture
                  src={tile.image}
                  webpSrc={tile.imageWebp}
                  alt={tile.label}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/5" />
                <div className="pointer-events-none absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-brand-red/40 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-70" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="text-xs font-semibold uppercase tracking-wide text-white/60">
                    <CountUp value={counts[tile.category] ?? 0} /> devices
                  </span>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{tile.label}</span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-brand-black">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
