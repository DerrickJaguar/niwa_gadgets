import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NavLink, Link } from "react-router-dom";
import logo from "../assets/images/logo.jpg";
import { site, whatsappLink } from "../data/site";
import { useCart } from "../store/cart";
import { useWishlist } from "../store/wishlist";
import { formatUGX } from "../lib/format";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Header({ onSearchClick }: { onSearchClick: () => void }) {
  const [open, setOpen] = useState(false);
  const { count, subtotal, openCart } = useCart();
  const { count: savedCount } = useWishlist();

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

        <div className="flex items-center gap-1 sm:gap-2">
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

          <Link
            to="/saved"
            aria-label={`Saved items${savedCount > 0 ? ` (${savedCount})` : ""}`}
            className="relative hidden h-9 w-9 items-center justify-center rounded-full text-brand-charcoal/70 transition-colors hover:bg-neutral-100 hover:text-brand-black md:flex"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path
                d="M12 20s-7-4.6-7-9.6A4.4 4.4 0 0 1 12 7.4 4.4 4.4 0 0 1 19 10.4c0 5-7 9.6-7 9.6Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {savedCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-black px-1 text-[10px] font-bold text-white">
                {savedCount}
              </span>
            )}
          </Link>

          <motion.a
            href={whatsappLink("Hi Niwa Gadgets, I'd like to know more about your stock.")}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 24 }}
            className="hidden items-center gap-1.5 rounded-full bg-whatsapp px-4 py-1.5 text-[13px] font-semibold text-white transition-colors hover:bg-whatsapp-dark lg:flex"
          >
            WhatsApp Us
          </motion.a>

          {/* Cart — the one control that must never be more than a tap away */}
          <button
            type="button"
            onClick={openCart}
            aria-label={count > 0 ? `Open cart, ${count} items` : "Open cart"}
            className="relative flex min-h-9 items-center gap-2 rounded-full bg-brand-black px-3 py-1.5 text-white transition-colors hover:bg-brand-charcoal"
          >
            <span className="relative">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16l-1.2 11a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8L4 7Z" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 7V5.5a3 3 0 0 1 6 0V7" strokeLinecap="round" />
              </svg>
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 24 }}
                    className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-red px-1 text-[10px] font-bold text-white"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
            {count > 0 && (
              <span className="hidden text-[13px] font-semibold tabular-nums sm:inline">
                {formatUGX(subtotal)}
              </span>
            )}
          </button>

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
              <NavLink
                to="/saved"
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-3 py-3 text-[17px] font-medium ${
                    isActive ? "text-brand-red" : "text-brand-charcoal"
                  }`
                }
              >
                Saved items
                {savedCount > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-black px-1.5 text-[11px] font-bold text-white">
                    {savedCount}
                  </span>
                )}
              </NavLink>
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
