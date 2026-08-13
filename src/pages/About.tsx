import gift from "../assets/images/gift.jpg";

export default function About() {
  return (
    <div>
      <section className="bg-brand-black text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
          <h1 className="text-3xl font-extrabold sm:text-4xl">About / Why Niwa</h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/70">
            Built on trust — because that's what sells a UK-used device.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold text-brand-black">The Clean Stock Promise</h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              Every secondhand and UK-used device that enters Niwa Gadgets goes through strict
              quality vetting before it ever reaches the shelf. We guarantee each unit is{" "}
              <strong>100% clean, scratch-free, and dent-free</strong> — no exceptions. If it
              doesn't meet that standard, it doesn't go out with our name on it.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              Our on-site technicians don't just sell devices — they know them inside out. That
              same expertise backs every repair and upgrade we do in the shop.
            </p>
          </div>
          <div>
            <img src={gift} alt="Niwa Gadgets — Clean Stock" className="w-full rounded-3xl object-cover shadow-lg" />
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-brand-black">Local Pickup</h3>
              <p className="mt-2 text-sm text-neutral-500">
                Visit the storefront at Pioneer Mall, browse physical stock, or drop off a device
                for assessment.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-brand-black">Countrywide Shipping</h3>
              <p className="mt-2 text-sm text-neutral-500">
                Fast, reliable delivery from our Kampala hub to any destination across Uganda.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-brand-black">Cross-Border Reach</h3>
              <p className="mt-2 text-sm text-neutral-500">
                We ship across East Africa, bringing Clean Stock to customers beyond Kampala.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h2 className="text-2xl font-extrabold text-brand-black">Real Stock, Real People</h2>
        <p className="mt-4 text-sm leading-relaxed text-neutral-600">
          Niwa Gadgets started as a shop floor in Pioneer Mall and grew on the back of one idea:
          buying a phone shouldn't feel like a gamble. Every device we sell is one we'd hand to
          our own family — and every repair is handled by hands that know the hardware. That's the
          standard behind the name.
        </p>
      </section>
    </div>
  );
}
