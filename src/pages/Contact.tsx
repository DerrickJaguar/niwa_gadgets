import { motion } from "framer-motion";
import Reveal from "../components/Reveal";
import PageHero from "../components/PageHero";
import ambassador from "../assets/images/ambassador.jpg";
import ambassadorWebp from "../assets/images/ambassador.webp";
import { site, telLink, whatsappLink } from "../data/site";

export default function Contact() {
  return (
    <div>
      <PageHero
        title="Visit Us or Order Online"
        subtitle="Shop PD117, Pioneer Mall, Kampala Road. Drop off your device for an assessment or browse physical stock in person."
        image={ambassador}
        imageWebp={ambassadorWebp}
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-14 md:grid-cols-2 md:gap-16">
            <Reveal>
              <div className="space-y-8 divide-y divide-black/5">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Address</h3>
                  <p className="mt-2 text-lg font-medium text-brand-black">{site.address}</p>
                  <a
                    href={site.mapLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block text-sm font-semibold text-brand-red hover:text-brand-red-dark"
                  >
                    Get Directions →
                  </a>
                </div>

                <div className="pt-8">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Hours</h3>
                  <p className="mt-2 text-lg font-medium text-brand-black">{site.hours}</p>
                </div>

                <div className="pt-8">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Phone</h3>
                  <a href={telLink(site.phones.primary.raw)} className="mt-2 block text-lg font-medium text-brand-black hover:text-brand-red">
                    {site.phones.primary.number} — {site.phones.primary.label}
                  </a>
                  <a href={telLink(site.phones.secondary.raw)} className="mt-1 block text-lg font-medium text-brand-black hover:text-brand-red">
                    {site.phones.secondary.number} — {site.phones.secondary.label}
                  </a>
                </div>

                <div className="pt-8">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Socials</h3>
                  <div className="mt-2 flex flex-wrap gap-4">
                    <a href={site.socials.tiktok} target="_blank" rel="noreferrer" className="text-sm font-semibold text-brand-black hover:text-brand-red">TikTok</a>
                    <a href={site.socials.instagram} target="_blank" rel="noreferrer" className="text-sm font-semibold text-brand-black hover:text-brand-red">Instagram</a>
                    <a href={site.socials.x} target="_blank" rel="noreferrer" className="text-sm font-semibold text-brand-black hover:text-brand-red">X</a>
                  </div>
                </div>
              </div>

              <motion.a
                href={whatsappLink("Hi Niwa Gadgets, I'd like to get in touch.")}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                className="mt-8 flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark"
              >
                Chat on WhatsApp
              </motion.a>
            </Reveal>

            <Reveal delay={0.1} y={32}>
              <div className="overflow-hidden rounded-[2rem] shadow-xl">
                <iframe
                  title="Niwa Gadgets — Pioneer Mall location"
                  src={site.mapEmbedSrc}
                  className="h-full min-h-[420px] w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
