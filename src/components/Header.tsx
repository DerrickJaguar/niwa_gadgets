import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/images/logo.jpg";
import { site, whatsappLink } from "../data/site";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-semibold tracking-wide transition-colors ${
      isActive ? "text-brand-red" : "text-brand-charcoal hover:text-brand-red"
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-black/5">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <img src={logo} alt="Niwa Gadgets" className="h-10 w-10 rounded-full object-cover" />
          <span className="hidden text-lg font-extrabold tracking-tight text-brand-black sm:inline">
            Niwa<span className="text-brand-red">Gadgets</span>
          </span>
        </NavLink>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === "/"}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappLink("Hi Niwa Gadgets, I'd like to know more about your stock.")}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-whatsapp-dark sm:flex"
          >
            WhatsApp Us
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-md text-brand-black md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-black/5 bg-white px-4 py-3 md:hidden">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-md px-3 py-3 text-base font-semibold ${
                  isActive ? "bg-brand-red/10 text-brand-red" : "text-brand-charcoal"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={whatsappLink("Hi Niwa Gadgets, I'd like to know more about your stock.")}
            target="_blank"
            rel="noreferrer"
            className="mt-2 rounded-md bg-whatsapp px-3 py-3 text-center text-base font-bold text-white"
          >
            WhatsApp Us
          </a>
          <a href={`tel:${site.phones.primary.raw}`} className="px-3 py-2 text-sm text-brand-charcoal/70">
            Call {site.phones.primary.number}
          </a>
        </nav>
      )}
    </header>
  );
}
