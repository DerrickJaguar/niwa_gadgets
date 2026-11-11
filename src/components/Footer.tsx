import { Link } from "react-router-dom";
import { site, telLink } from "../data/site";

export default function Footer() {
  return (
    <footer className="bg-neutral-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-4">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
              <li><Link to="/shop" className="hover:text-brand-black">Shop all</Link></li>
              <li><Link to="/cart" className="hover:text-brand-black">Your cart</Link></li>
              <li><Link to="/saved" className="hover:text-brand-black">Saved items</Link></li>
              <li><Link to="/services" className="hover:text-brand-black">Services</Link></li>
              <li><Link to="/about" className="hover:text-brand-black">About / Why Niwa</Link></li>
              <li><Link to="/contact" className="hover:text-brand-black">Contact / Visit Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
              <li>{site.address}</li>
              <li>{site.hours}</li>
              <li>
                <a href={telLink(site.phones.primary.raw)} className="hover:text-brand-black">
                  {site.phones.primary.number} ({site.phones.primary.label})
                </a>
              </li>
              <li>
                <a href={telLink(site.phones.secondary.raw)} className="hover:text-brand-black">
                  {site.phones.secondary.number} ({site.phones.secondary.label})
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Follow</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
              <li>
                <a href={site.socials.tiktok} target="_blank" rel="noreferrer" className="hover:text-brand-black">
                  TikTok — @niwagadgets
                </a>
              </li>
              <li>
                <a href={site.socials.instagram} target="_blank" rel="noreferrer" className="hover:text-brand-black">
                  Instagram — @niwagadgets
                </a>
              </li>
              <li>
                <a href={site.socials.x} target="_blank" rel="noreferrer" className="hover:text-brand-black">
                  X — @NiwaGadgets1
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
              Ordering
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
              <li>Free collection at Pioneer Mall</li>
              <li>Kampala delivery from UGX 10,000</li>
              <li>Pay by MTN MoMo, Airtel Money, cash or bank</li>
              <li>Prices in UGX, confirmed on WhatsApp</li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              Your trusted plug for premium gadgets &amp; expert repairs in Kampala.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-black/5">
        <div className="mx-auto max-w-6xl px-4 py-5 text-xs text-neutral-400 sm:px-6">
          © {new Date().getFullYear()} Niwa Gadgets. All Rights Reserved. Designed for maximum
          reliability across East Africa.
        </div>
      </div>
    </footer>
  );
}
