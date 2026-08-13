import { site, telLink, whatsappLink } from "../data/site";

export default function Contact() {
  return (
    <div>
      <section className="bg-brand-black text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
          <h1 className="text-3xl font-extrabold sm:text-4xl">Visit Us Today or Order Online</h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/70">
            Locate the physical storefront at Shop PD117 inside Pioneer Mall on Kampala Road. Drop
            off your device for an assessment or browse physical stock in person.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-500">Address</h3>
              <p className="mt-2 text-base font-semibold text-brand-black">{site.address}</p>
              <a
                href={site.mapLink}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-sm font-bold text-brand-red hover:underline"
              >
                Get Directions →
              </a>
            </div>

            <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-500">Hours</h3>
              <p className="mt-2 text-base font-semibold text-brand-black">{site.hours}</p>
            </div>

            <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-500">Phone</h3>
              <a href={telLink(site.phones.primary.raw)} className="mt-2 block text-base font-semibold text-brand-black hover:text-brand-red">
                {site.phones.primary.number} — {site.phones.primary.label}
              </a>
              <a href={telLink(site.phones.secondary.raw)} className="mt-1 block text-base font-semibold text-brand-black hover:text-brand-red">
                {site.phones.secondary.number} — {site.phones.secondary.label}
              </a>
            </div>

            <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-500">Socials</h3>
              <div className="mt-2 flex flex-wrap gap-3">
                <a href={site.socials.tiktok} target="_blank" rel="noreferrer" className="text-sm font-bold text-brand-black hover:text-brand-red">TikTok</a>
                <a href={site.socials.instagram} target="_blank" rel="noreferrer" className="text-sm font-bold text-brand-black hover:text-brand-red">Instagram</a>
                <a href={site.socials.x} target="_blank" rel="noreferrer" className="text-sm font-bold text-brand-black hover:text-brand-red">X</a>
              </div>
            </div>

            <a
              href={whatsappLink("Hi Niwa Gadgets, I'd like to get in touch.")}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-whatsapp-dark"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-black/5 shadow-sm">
            <iframe
              title="Niwa Gadgets — Pioneer Mall location"
              src={site.mapEmbedSrc}
              className="h-full min-h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
