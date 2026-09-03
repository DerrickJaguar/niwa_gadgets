import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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

export default function Header({ onSearchClick }: { onSearchClick: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/75 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <img src={logo} alt="Niwa Gadgets" className="h-7 w-7 rounded-full object-cover" />
          <span className="text-[15px] font-bold tracking-tight text-brand-black">
            Niwa<span className="text-brand-red">Gadgets</span>
          </span>
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} className="relative px-3 py-2">
              {({ isActive }) => (
                <>
                  <span
                    className={`text-[13px] font-medium tracking-tight transition-colors ${
                      isActive ? "text-brand-black" : "text-brand-charcoal/70 hover:text-brand-black"
                    }`}
                  >
                    {link.label}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-px h-[2px] rounded-full bg-brand-red"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onSearchClick}
            aria-label="Search the catalog"
            className="hidden h-9 w-9 items-center justify-center rounded-full text-brand-charcoal/70 transition-colors hover:bg-neutral-100 hover:text-brand-black md:flex"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
            </svg>
          </button>
          <motion.a
            href={whatsappLink("Hi Niwa Gadgets, I'd like to know more about your stock.")}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 24 }}
            className="hidden items-center gap-1.5 rounded-full bg-whatsapp px-4 py-1.5 text-[13px] font-semibold text-white transition-colors hover:bg-whatsapp-dark sm:flex"
          >
            WhatsApp Us
          </motion.a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-full text-brand-black md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M3 7h18M3 12h18M3 17h18" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-black/5 bg-white/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-3 text-[17px] font-medium ${
                      isActive ? "text-brand-red" : "text-brand-charcoal"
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
                className="mt-2 rounded-full bg-whatsapp px-3 py-3 text-center text-[15px] font-semibold text-white"
              >
                WhatsApp Us
              </a>
              <a href={`tel:${site.phones.primary.raw}`} className="px-3 py-2 text-center text-sm text-brand-charcoal/60">
                Call {site.phones.primary.number}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
