import gift from "../assets/images/gift.jpg";
import giftWebp from "../assets/images/gift.webp";
import iphoneBoxes from "../assets/images/iphone-boxes.jpg";
import iphoneBoxesWebp from "../assets/images/iphone-boxes.webp";
import Reveal from "../components/Reveal";
import PageHero from "../components/PageHero";
import Picture from "../components/Picture";

export default function About() {
  return (
    <div>
      <PageHero
        title="Why Niwa"
        subtitle="Built on trust — because that's what sells a UK-used device."
        image={iphoneBoxes}
        imageWebp={iphoneBoxesWebp}
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-14 md:grid-cols-2 md:gap-20">
            <Reveal>
              <span className="text-sm font-semibold uppercase tracking-wide text-brand-red">
                The Clean Stock Promise
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-black sm:text-4xl">
                100% clean, scratch-free, dent-free. No exceptions.
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-neutral-500">
                Every secondhand and UK-used device that enters Niwa Gadgets goes through strict
                quality vetting before it ever reaches the shelf. If it doesn't meet that
                standard, it doesn't go out with our name on it.
              </p>
              <p className="mt-4 max-w-md leading-relaxed text-neutral-500">
                Our on-site technicians don't just sell devices — they know them inside out. That
                same expertise backs every repair and upgrade we do in the shop.
              </p>
            </Reveal>
            <Reveal delay={0.1} y={32}>
              <div className="overflow-hidden rounded-[2rem] shadow-xl">
                <Picture src={gift} webpSrc={giftWebp} alt="Niwa Gadgets — Clean Stock" className="w-full object-cover" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-black/5 bg-neutral-50 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 sm:grid-cols-3">
            {[
              {
                title: "Local Pickup",
                body: "Visit the storefront at Pioneer Mall, browse physical stock, or drop off a device for assessment.",
              },
              {
                title: "Countrywide Shipping",
                body: "Fast, reliable delivery from our Kampala hub to any destination across Uganda.",
              },
              {
                title: "Cross-Border Reach",
                body: "We ship across East Africa, bringing Clean Stock to customers beyond Kampala.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <h3 className="text-lg font-bold tracking-tight text-brand-black">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-500">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <Reveal>
          <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight text-brand-black">Real Stock, Real People</h2>
            <p className="mt-5 leading-relaxed text-neutral-500">
              Niwa Gadgets started as a shop floor in Pioneer Mall and grew on the back of one
              idea: buying a phone shouldn't feel like a gamble. Every device we sell is one we'd
              hand to our own family — and every repair is handled by hands that know the
              hardware. That's the standard behind the name.
            </p>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
