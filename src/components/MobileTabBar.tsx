import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "../store/cart";

function Tab({
  active,
  label,
  badge,
  children,
}: {
  active: boolean;
  label: string;
  badge?: number;
  children: ReactNode;
}) {
  return (
    <>
      <span className={`relative ${active ? "text-brand-red" : "text-neutral-400"}`}>
        {children}
        <AnimatePresence>
          {badge !== undefined && badge > 0 && (
            <motion.span
              key={badge}
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 24 }}
              className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-red px-1 text-[10px] font-bold text-white"
            >
              {badge > 9 ? "9+" : badge}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span
        className={`text-[10px] font-semibold ${active ? "text-brand-red" : "text-neutral-400"}`}
      >
        {label}
      </span>
    </>
  );
}

const tabClass =
  "flex min-h-14 flex-1 flex-col items-center justify-center gap-1 py-2 active:bg-neutral-100/70";

export default function MobileTabBar({ onSearchClick }: { onSearchClick: () => void }) {
  const { count } = useCart();

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-black/5 bg-white/92 backdrop-blur-xl [padding-bottom:env(safe-area-inset-bottom)] md:hidden"
    >
      <NavLink to="/" end className={tabClass}>
        {({ isActive }) => (
          <Tab active={isActive} label="Home">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 11l9-7 9 7" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Tab>
        )}
      </NavLink>

      <NavLink to="/shop" className={tabClass}>
        {({ isActive }) => (
          <Tab active={isActive} label="Shop">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
              <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
              <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
              <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
            </svg>
          </Tab>
        )}
      </NavLink>

      <button type="button" onClick={onSearchClick} className={tabClass}>
        <Tab active={false} label="Search">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
          </svg>
        </Tab>
      </button>

      <NavLink to="/saved" className={tabClass}>
        {({ isActive }) => (
          <Tab active={isActive} label="Saved">
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill={isActive ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                d="M12 20s-7-4.6-7-9.6A4.4 4.4 0 0 1 12 7.4 4.4 4.4 0 0 1 19 10.4c0 5-7 9.6-7 9.6Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Tab>
        )}
      </NavLink>

      <NavLink to="/cart" className={tabClass}>
        {({ isActive }) => (
          <Tab active={isActive} label="Cart" badge={count}>
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16l-1.2 11a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8L4 7Z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 7V5.5a3 3 0 0 1 6 0V7" strokeLinecap="round" />
            </svg>
          </Tab>
        )}
      </NavLink>
    </nav>
  );
}
