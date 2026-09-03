import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import Reveal from "../components/Reveal";
import PageHero from "../components/PageHero";
import macbooks from "../assets/images/macbooks.jpg";
import macbooksWebp from "../assets/images/macbooks.webp";
import { whatsappLink } from "../data/site";

export default function Services() {
  const [form, setForm] = useState({ name: "", phone: "", device: "", issue: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = `Hi Niwa Gadgets, I'd like to book a repair.\nName: ${form.name}\nPhone: ${form.phone}\nDevice: ${form.device}\nIssue: ${form.issue}`;
    window.open(whatsappLink(message), "_blank", "noreferrer");
  };

  return (
    <div>
      <PageHero
        title="Services"
        subtitle="More than a reseller — a place to maintain your devices too."
        image={macbooks}
        imageWebp={macbooksWebp}
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-16 md:grid-cols-2">
            <Reveal>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-red/10 text-brand-red">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <rect x="4" y="3" width="16" height="12" rx="1.5" />
                  <path d="M2 19h20M9 19v2h6v-2" strokeLinecap="round" />
                  <path d="M8 8h3M8 11h5" strokeLinecap="round" />
                </svg>
              </div>
              <h2 className="mt-5 text-2xl font-bold tracking-tight text-brand-black">Hardware &amp; Performance Upgrades</h2>
              <p className="mt-4 max-w-md text-neutral-500 leading-relaxed">
                Is your laptop slowing down? We specialize in professional RAM expansions,
                high-speed SSD replacements, and complete operating system optimization to bring
                your machine back to peak performance.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-red/10 text-brand-red">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <rect x="7" y="2" width="10" height="20" rx="2" />
                  <path d="M11 18h2" strokeLinecap="round" />
                </svg>
              </div>
              <h2 className="mt-5 text-2xl font-bold tracking-tight text-brand-black">Professional Gadget Repair</h2>
              <p className="mt-4 max-w-md text-neutral-500 leading-relaxed">
                Broken screens, battery degradation, charging port failures, or complex
                motherboard glitches — our experienced on-site technical team uses precision tools
                to diagnose and repair your smartphones and computers quickly.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-black/5 bg-neutral-50 py-20 sm:py-28">
        <div className="mx-auto max-w-xl px-4 sm:px-6">
          <Reveal>
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-brand-black">Book a Repair</h2>
              <p className="mt-3 text-neutral-500">
                A few details, and we'll pick up the conversation on WhatsApp.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="mt-10 space-y-4 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-brand-black">Name</label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-black/10 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-brand-red"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-brand-black">Phone</label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-black/10 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-brand-red"
                  placeholder="e.g. 0752 186467"
                />
              </div>
              <div>
                <label htmlFor="device" className="block text-sm font-medium text-brand-black">Device</label>
                <input
                  id="device"
                  required
                  value={form.device}
                  onChange={(e) => setForm({ ...form, device: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-black/10 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-brand-red"
                  placeholder="e.g. iPhone 13 Pro"
                />
              </div>
              <div>
                <label htmlFor="issue" className="block text-sm font-medium text-brand-black">Issue</label>
                <textarea
                  id="issue"
                  required
                  rows={3}
                  value={form.issue}
                  onChange={(e) => setForm({ ...form, issue: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-black/10 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-brand-red"
                  placeholder="Describe the problem"
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark"
              >
                Book a Repair on WhatsApp
              </motion.button>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
