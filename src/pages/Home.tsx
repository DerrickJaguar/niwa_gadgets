import { Link } from "react-router-dom";
import ambassador from "../assets/images/ambassador.jpg";
import ValuePillar from "../components/ValuePillar";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { site, whatsappLink, telLink } from "../data/site";

export default function Home() {
  const featured = products.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-black text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
          <div>
            <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
              Your Trusted Plug for Premium Gadgets &amp;{" "}
              <span className="text-brand-red">Expert Repairs</span> in Kampala.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
              Discover brand new and pristine, scratch-free UK-used smartphones, laptops, and
              accessories. Backed by expert technical support and countrywide delivery.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/shop"
                className="rounded-full bg-brand-red px-6 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-brand-red-dark"
              >
                Browse Our Catalog
              </Link>
              <a
                href={whatsappLink("Hi Niwa Gadgets, I'd like to book a repair.")}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/30 px-6 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                Book a Repair
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <img
              src={ambassador}
              alt="Niwa Gadgets — premium stock"
              className="w-full rounded-3xl object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Value pillars */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-3">
          <ValuePillar
            title="Strict Quality Control"
            description="Every UK-used device is hand-verified to be dent-free and structurally sound. No exceptions."
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3Z" strokeLinejoin="round" />
                <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
          />
          <ValuePillar
            title="Region-Wide Shipping"
            description="Fast, reliable delivery directly from the Kampala hub to any destination across Uganda and East Africa."
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" strokeLinejoin="round" />
                <circle cx="7" cy="18" r="1.6" />
                <circle cx="17" cy="18" r="1.6" />
              </svg>
            }
          />
          <ValuePillar
            title="On-Site Technicians"
            description="Don't just buy — maintain. The team handles hardware upgrades and complex overhauls right in the shop."
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14.7 6.3a3 3 0 1 0-4.24 4.24L3 18v3h3l7.46-7.46a3 3 0 0 0 4.24-4.24l-2.3 2.3-2-2 2.3-2.3Z" strokeLinejoin="round" />
              </svg>
            }
          />
        </div>
      </section>

      {/* Featured stock */}
      <section className="bg-neutral-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-brand-black sm:text-3xl">Featured Stock</h2>
              <p className="mt-2 text-sm text-neutral-500">
                A few highlights from our current lineup — full catalog moves fast.
              </p>
            </div>
            <Link to="/shop" className="hidden text-sm font-bold text-brand-red hover:underline sm:block">
              View all →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Link
            to="/shop"
            className="mt-8 block text-center text-sm font-bold text-brand-red hover:underline sm:hidden"
          >
            View all →
          </Link>
        </div>
      </section>

      {/* Social proof */}
      <section className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
        <h2 className="text-2xl font-extrabold text-brand-black sm:text-3xl">Follow the Shop Floor</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-neutral-500">
          We post real walkarounds of new stock on TikTok and Instagram — see what's fresh before
          it hits the site.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href={site.socials.tiktok}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-black/10 px-5 py-2.5 text-sm font-bold text-brand-black hover:bg-neutral-50"
          >
            TikTok @niwagadgets
          </a>
          <a
            href={site.socials.instagram}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-black/10 px-5 py-2.5 text-sm font-bold text-brand-black hover:bg-neutral-50"
          >
            Instagram @niwagadgets
          </a>
          <a
            href={site.socials.x}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-black/10 px-5 py-2.5 text-sm font-bold text-brand-black hover:bg-neutral-50"
          >
            X @NiwaGadgets1
          </a>
        </div>
      </section>

      {/* Repair teaser */}
      <section className="bg-brand-red">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-14 text-center text-white sm:px-6 md:flex-row md:justify-between md:text-left">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Screen cracked? Battery dying?</h2>
            <p className="mt-2 text-white/85">
              Our on-site technicians handle repairs and hardware upgrades — fast, precise, and local.
            </p>
          </div>
          <Link
            to="/services"
            className="shrink-0 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-red transition-transform hover:scale-105"
          >
            Book a Repair
          </Link>
        </div>
      </section>

      {/* Trust footer band */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 rounded-2xl border border-black/5 bg-neutral-50 p-8 sm:grid-cols-3">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-500">Visit Us</h3>
            <p className="mt-2 text-sm text-brand-black">{site.address}</p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-500">Hours</h3>
            <p className="mt-2 text-sm text-brand-black">{site.hours}</p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-500">Call Us</h3>
            <a href={telLink(site.phones.primary.raw)} className="mt-2 block text-sm font-bold text-brand-red">
              {site.phones.primary.number}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
