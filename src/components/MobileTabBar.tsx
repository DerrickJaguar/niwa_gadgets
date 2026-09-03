import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { whatsappLink } from "../data/site";

function TabIcon({ children, active }: { children: ReactNode; active: boolean }) {
  return (
    <span className={active ? "text-brand-red" : "text-neutral-400"}>
      {children}
    </span>
  );
}

export default function MobileTabBar({ onSearchClick }: { onSearchClick: () => void }) {
  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-black/5 bg-white/90 backdrop-blur-xl [padding-bottom:env(safe-area-inset-bottom)] md:hidden"
    >
      <NavLink to="/" end className="flex flex-1 flex-col items-center justify-center gap-1 py-2.5">
        {({ isActive }) => (
          <>
            <TabIcon active={isActive}>
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 11l9-7 9 7" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </TabIcon>
            <span className={`text-[10px] font-semibold ${isActive ? "text-brand-red" : "text-neutral-400"}`}>
              Home
            </span>
          </>
        )}
      </NavLink>

      <NavLink to="/shop" className="flex flex-1 flex-col items-center justify-center gap-1 py-2.5">
        {({ isActive }) => (
          <>
            <TabIcon active={isActive}>
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 8l1-4h14l1 4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 8h18l-1.2 11a2 2 0 0 1-2 1.8H6.2a2 2 0 0 1-2-1.8L3 8Z" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 12a3 3 0 0 0 6 0" strokeLinecap="round" />
              </svg>
            </TabIcon>
            <span className={`text-[10px] font-semibold ${isActive ? "text-brand-red" : "text-neutral-400"}`}>
              Shop
            </span>
          </>
        )}
      </NavLink>

      <button
        type="button"
        onClick={onSearchClick}
        className="flex flex-1 flex-col items-center justify-center gap-1 py-2.5"
      >
        <span className="text-neutral-400">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
          </svg>
        </span>
        <span className="text-[10px] font-semibold text-neutral-400">Search</span>
      </button>

      <a
        href={whatsappLink("Hi Niwa Gadgets, I'd like to know more about your stock.")}
        target="_blank"
        rel="noreferrer"
        className="flex flex-1 flex-col items-center justify-center gap-1 py-2.5"
      >
        <span className="text-whatsapp">
          <svg viewBox="0 0 32 32" width="21" height="21" fill="currentColor" aria-hidden="true">
            <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.34.66 4.523 1.804 6.383L4 29l7.79-1.77A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 21.75c-1.99 0-3.85-.55-5.44-1.5l-.39-.23-4.62 1.05 1.08-4.5-.25-.4A9.72 9.72 0 0 1 5.25 15c0-5.93 4.82-10.75 10.75-10.75S26.75 9.07 26.75 15 21.93 24.75 16.004 24.75Zm5.95-8.14c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.22.32-.84 1.05-1.03 1.26-.19.22-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.6-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.56.16-.19.21-.32.32-.54.11-.22.05-.4-.03-.56-.08-.16-.73-1.77-1-2.42-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.7 0 1.6 1.16 3.14 1.32 3.36.16.22 2.29 3.5 5.55 4.9.78.34 1.38.54 1.85.69.78.25 1.48.21 2.04.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37Z" />
          </svg>
        </span>
        <span className="text-[10px] font-semibold text-whatsapp">Chat</span>
      </a>
    </nav>
  );
}
