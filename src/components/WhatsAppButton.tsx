import { useLocation, useMatch } from "react-router-dom";
import { whatsappLink } from "../data/site";

/**
 * Floating chat button. On mobile it sits just above the tab bar, but hides on
 * routes that already own the thumb zone with a sticky action bar.
 */
export default function WhatsAppButton() {
  const { pathname } = useLocation();
  const onProduct = useMatch("/product/:id") !== null;
  const hasStickyBar = onProduct || pathname === "/cart" || pathname === "/checkout";

  return (
    <div
      className={`fixed bottom-[calc(4.6rem+env(safe-area-inset-bottom))] right-4 z-30 h-13 w-13 md:bottom-5 md:right-5 md:h-14 md:w-14 md:block ${
        hasStickyBar ? "hidden md:block" : "block"
      }`}
    >
      <span
        className="absolute inset-0 animate-ping rounded-full bg-whatsapp opacity-40"
        style={{ animationDuration: "2.6s" }}
      />
      <a
        href={whatsappLink("Hi Niwa Gadgets, I'd like to know more about your stock.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Niwa Gadgets on WhatsApp"
        className="relative flex h-13 w-13 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 active:scale-95 md:h-14 md:w-14"
      >
        <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden="true" className="md:h-[30px] md:w-[30px]">
          <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.34.66 4.523 1.804 6.383L4 29l7.79-1.77A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 21.75c-1.99 0-3.85-.55-5.44-1.5l-.39-.23-4.62 1.05 1.08-4.5-.25-.4A9.72 9.72 0 0 1 5.25 15c0-5.93 4.82-10.75 10.75-10.75S26.75 9.07 26.75 15 21.93 24.75 16.004 24.75Zm5.95-8.14c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.22.32-.84 1.05-1.03 1.26-.19.22-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.6-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.56.16-.19.21-.32.32-.54.11-.22.05-.4-.03-.56-.08-.16-.73-1.77-1-2.42-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.7 0 1.6 1.16 3.14 1.32 3.36.16.22 2.29 3.5 5.55 4.9.78.34 1.38.54 1.85.69.78.25 1.48.21 2.04.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37Z" />
        </svg>
      </a>
    </div>
  );
}
