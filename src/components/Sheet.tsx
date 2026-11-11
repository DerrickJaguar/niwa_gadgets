import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useIsDesktop } from "../hooks/useMediaQuery";

/**
 * Bottom sheet on phones, side drawer from `sm` up — the native-feeling pattern
 * on each. Drag-to-dismiss is enabled on the mobile layout.
 */
export default function Sheet({
  open,
  onClose,
  title,
  children,
  footer,
  side = "right",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  side?: "right" | "left";
}) {
  const isDesktop = useIsDesktop();

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const panelMotion = isDesktop
    ? {
        initial: { x: side === "right" ? "100%" : "-100%" },
        animate: { x: 0 },
        exit: { x: side === "right" ? "100%" : "-100%" },
      }
    : { initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" } };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[65]" role="dialog" aria-modal="true" aria-label={title}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
          />

          <motion.div
            {...panelMotion}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
            drag={isDesktop ? false : "y"}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.4 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 120 || info.velocity.y > 600) onClose();
            }}
            className={`absolute flex flex-col bg-white shadow-2xl ${
              side === "right" ? "sm:right-0" : "sm:left-0"
            } inset-x-0 bottom-0 max-h-[88vh] rounded-t-3xl sm:inset-x-auto sm:inset-y-0 sm:max-h-none sm:w-[26rem] sm:rounded-none`}
          >
            {/* Grab handle, mobile only. */}
            <div className="flex justify-center pt-2.5 sm:hidden">
              <span className="h-1 w-10 rounded-full bg-neutral-300" />
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <h2 className="text-[17px] font-bold tracking-tight text-brand-black">{title}</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${title.toLowerCase()}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-brand-black transition-colors hover:bg-neutral-100"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain border-t border-black/5 px-5 py-4">
              {children}
            </div>

            {footer && (
              <div className="border-t border-black/5 bg-white px-5 py-4 [padding-bottom:calc(1rem+env(safe-area-inset-bottom))]">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
