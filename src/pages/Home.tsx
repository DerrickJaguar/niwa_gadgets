import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ambassador from "../assets/images/ambassador.jpg";
import ambassadorWebp from "../assets/images/ambassador.webp";
import iphoneBoxes from "../assets/images/iphone-boxes.jpg";
import iphoneBoxesWebp from "../assets/images/iphone-boxes.webp";
import macbooks from "../assets/images/macbooks.jpg";
import macbooksWebp from "../assets/images/macbooks.webp";
import Reveal from "../components/Reveal";
import FeatureSpread from "../components/FeatureSpread";
import CategoryTiles from "../components/CategoryTiles";
import ProductCarousel from "../components/ProductCarousel";
import ProductCard from "../components/ProductCard";
import MotionLink from "../components/MotionLink";
import { products, savingsPercent } from "../data/products";
import { site, whatsappLink, telLink } from "../data/site";

const springTap = { type: "spring" as const, stiffness: 400, damping: 24 };

const featuredIds = [
  "iphone-15-pro-max",
  "samsung-galaxy-s24",
  "google-pixel-9",
  "macbook-pro",
  "dell-laptop",
  "wireless-earbuds",
];

export default function Home() {
  const featured = featuredIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is (typeof products)[number] => Boolean(p));

  const deals = products
    .filter((p) => p.compareAtPrice && p.compareAtPrice > p.price && p.stock > 0)
    .sort((a, b) => (savingsPercent(b) ?? 0) - (savingsPercent(a) ?? 0))
    .slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="bg-grain relative min-h-[100svh] overflow-hidden bg-brand-black text-white sm:min-h-[92vh]">
        <div className="absolute inset-0 md:left-[46%]">
          <picture>
            <source srcSet={ambassadorWebp} type="image/webp" />
            <motion.img
              initial={{ scale: 1.12, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              src={ambassador}
              alt="Niwa Gadgets — premium stock"
              className="h-full w-full object-cover object-top"
            />
          </picture>
        </div>

        {/* scrims: near-opaque on mobile so overlaid text stays legible; left-to-right fade on desktop split */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/90 to-brand-black/55 md:bg-gradient-to-r md:from-brand-black md:via-brand-black/45 md:to-transparent" />
        <div className="pointer-events-none absolute -left-1/4 top-0 h-full w-2/3 bg-[radial-gradient(ellipse_at_top_left,_rgba(218,31,38,0.4),_transparent_60%)]" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-1/2 w-1/2 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(120,15,20,0.35),_transparent_65%)] md:hidden" />

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-4 pb-16 pt-24 sm:min-h-[92vh] sm:px-6 sm:pb-20 md:justify-center md:pb-0">
          <div className="md:max-w-lg">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.5rem,6vw+1rem,4.75rem)] font-bold leading-[1.05] tracking-tight"
            >
              Your Trusted Plug for <span className="text-brand-red">Premium</span> Gadgets.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-md text-lg leading-relaxed text-white/65 sm:text-xl"
            >
              Brand new and pristine, scratch-free UK-used smartphones, laptops, and accessories —
              backed by expert technical support and countrywide delivery.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <MotionLink
                to="/shop"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={springTap}
                className="rounded-full bg-brand-red px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(218,31,38,0.35)]"
              >
                Browse Our Catalog
              </MotionLink>
              <a
                href={whatsappLink("Hi Niwa Gadgets, I'd like to book a repair.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 transition-colors hover:text-white"
              >
                Book a Repair
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
        >
          <div className="h-9 w-6 animate-bounce rounded-full border border-white/25">
            <div className="mx-auto mt-1.5 h-1.5 w-1 rounded-full bg-white/50" />
          </div>
        </motion.div>
      </section>

      <CategoryTiles />

      {/* Feature spreads */}
      <FeatureSpread
        eyebrow="Clean Stock Promise"
        title="Every UK-used device is hand-verified."
        description="Dent-free, scratch-free, structurally sound — no exceptions. If it doesn't meet the standard, it doesn't leave our shop with our name on it."
        image={iphoneBoxes}
        imageWebp={iphoneBoxesWebp}
        stats={["Dent-free", "Scratch-free", "Fully tested"]}
      />
      <FeatureSpread
        eyebrow="Delivery"
        title="From our Kampala hub to your door — anywhere in East Africa."
        description="Fast, reliable shipping across Uganda, with cross-border delivery for customers beyond it. A local shop with regional reach."
        image={macbooks}
        imageWebp={macbooksWebp}
        stats={["Countrywide", "Cross-border", "Fast dispatch"]}
        reverse
        dark
      />

      {/* Featured stock */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="flex items-end justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-brand-black sm:text-4xl">Featured Stock</h2>
                <p className="mt-2 text-neutral-500">Across every brand we carry — the full catalog moves fast.</p>
              </div>
              <Link to="/shop" className="hidden text-sm font-semibold text-brand-red hover:text-brand-red-dark sm:block">
                View all →
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="mt-10">
          <ProductCarousel products={featured} />
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Link
            to="/shop"
            className="mt-10 block text-center text-sm font-semibold text-brand-red hover:text-brand-red-dark sm:hidden"
          >
            View all →
          </Link>
        </div>
      </section>

      {/* Price-drop deals */}
      {deals.length > 0 && (
        <section className="border-t border-black/5 bg-neutral-50 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-red/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-brand-red">
                    Price drops
                  </span>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-black sm:text-4xl">
                    This week's deals
                  </h2>
                  <p className="mt-2 text-neutral-500">
                    Reduced while stock lasts — add to cart and we'll hold it for you.
                  </p>
                </div>
                <Link
                  to="/shop"
                  className="hidden shrink-0 text-sm font-semibold text-brand-red hover:text-brand-red-dark sm:block"
                >
                  Shop all →
                </Link>
              </div>
            </Reveal>

            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-4 sm:gap-x-5">
              {deals.map((product, i) => (
                <Reveal key={product.id} delay={i * 0.06}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Social proof */}
      <section className="border-t border-black/5 bg-neutral-50 py-20 text-center sm:py-24">
        <Reveal>
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight text-brand-black sm:text-4xl">Follow the Shop Floor</h2>
            <p className="mx-auto mt-3 max-w-xl text-neutral-500">
              Real walkarounds of new stock, posted on TikTok and Instagram before it hits the site.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {[
                { label: "TikTok — @niwagadgets", href: site.socials.tiktok },
                { label: "Instagram — @niwagadgets", href: site.socials.instagram },
                { label: "X — @NiwaGadgets1", href: site.socials.x },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-semibold text-brand-black transition-colors hover:border-black/20"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Repair teaser */}
      <section className="bg-grain relative overflow-hidden bg-brand-red">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(0,0,0,0.2),_transparent_60%)]" />
        <Reveal>
          <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-16 text-center text-white sm:px-6 sm:py-20 md:flex-row md:justify-between md:text-left">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Screen cracked? Battery dying?</h2>
              <p className="mt-2 text-white/85">
                Our on-site technicians handle repairs and hardware upgrades — fast, precise, and local.
              </p>
            </div>
            <MotionLink
              to="/services"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={springTap}
              className="shrink-0 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-red"
            >
              Book a Repair
            </MotionLink>
          </div>
        </Reveal>
      </section>

      {/* Trust footer band */}
      <section className="bg-white py-16">
        <Reveal>
          <div className="mx-auto grid max-w-6xl gap-8 divide-y divide-black/5 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
            <div className="pt-8 first:pt-0 sm:px-8 sm:pt-0">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Visit Us</h3>
              <p className="mt-2 text-sm font-medium text-brand-black">{site.address}</p>
            </div>
            <div className="pt-8 sm:px-8 sm:pt-0">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Hours</h3>
              <p className="mt-2 text-sm font-medium text-brand-black">{site.hours}</p>
            </div>
            <div className="pt-8 sm:px-8 sm:pt-0">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Call Us</h3>
              <a href={telLink(site.phones.primary.raw)} className="mt-2 block text-sm font-semibold text-brand-red">
                {site.phones.primary.number}
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
