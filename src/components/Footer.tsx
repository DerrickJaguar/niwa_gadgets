import { Link } from "react-router-dom";
import logo from "../assets/images/logo.jpg";
import { site, telLink } from "../data/site";

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <img src={logo} alt="Niwa Gadgets" className="h-10 w-10 rounded-full object-cover" />
            <span className="text-lg font-extrabold">
              Niwa<span className="text-brand-red">Gadgets</span>
            </span>
          </div>
          <p className="mt-3 text-sm text-white/60">
            Your trusted plug for premium gadgets & expert repairs in Kampala.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white/80">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/60">
            <li><Link to="/shop" className="hover:text-white">Shop</Link></li>
            <li><Link to="/services" className="hover:text-white">Services</Link></li>
            <li><Link to="/about" className="hover:text-white">About / Why Niwa</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact / Visit Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white/80">Contact</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/60">
            <li>{site.address}</li>
            <li>{site.hours}</li>
            <li>
              <a href={telLink(site.phones.primary.raw)} className="hover:text-white">
                {site.phones.primary.number} ({site.phones.primary.label})
              </a>
            </li>
            <li>
              <a href={telLink(site.phones.secondary.raw)} className="hover:text-white">
                {site.phones.secondary.number} ({site.phones.secondary.label})
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white/80">Follow Us</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/60">
            <li>
              <a href={site.socials.tiktok} target="_blank" rel="noreferrer" className="hover:text-white">
                TikTok — @niwagadgets
              </a>
            </li>
            <li>
              <a href={site.socials.instagram} target="_blank" rel="noreferrer" className="hover:text-white">
                Instagram — @niwagadgets
              </a>
            </li>
            <li>
              <a href={site.socials.x} target="_blank" rel="noreferrer" className="hover:text-white">
                X — @NiwaGadgets1
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/50 sm:px-6">
        © {new Date().getFullYear()} Niwa Gadgets. All Rights Reserved. Designed for maximum reliability across East Africa.
      </div>
    </footer>
  );
}
