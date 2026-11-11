import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 pb-24 pt-20 text-center sm:px-6">
      <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-brand-red">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-brand-black sm:text-4xl">
        Page not found
      </h1>
      <p className="mx-auto mt-3 max-w-md text-neutral-500">
        That link doesn't exist — it may have moved. Try the shop, or ask us on WhatsApp and we'll
        point you to what you're after.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/shop"
          className="inline-flex min-h-12 items-center rounded-full bg-brand-red px-6 text-[15px] font-semibold text-white transition-colors hover:bg-brand-red-dark"
        >
          Go to the shop
        </Link>
        <Link
          to="/"
          className="inline-flex min-h-12 items-center rounded-full border border-black/10 px-6 text-[15px] font-semibold text-brand-black transition-colors hover:border-brand-red hover:text-brand-red"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
