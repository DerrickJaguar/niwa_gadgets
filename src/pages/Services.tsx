import { useState, type FormEvent } from "react";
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
      <section className="bg-brand-black text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
          <h1 className="text-3xl font-extrabold sm:text-4xl">Services</h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/70">
            More than a reseller — Niwa Gadgets is a place to maintain your devices too.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-black/5 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="4" y="3" width="16" height="12" rx="1.5" />
                <path d="M2 19h20M9 19v2h6v-2" strokeLinecap="round" />
                <path d="M8 8h3M8 11h5" strokeLinecap="round" />
              </svg>
            </div>
            <h2 className="mt-4 text-xl font-bold text-brand-black">Hardware &amp; Performance Upgrades</h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-500">
              Is your laptop slowing down? We specialize in professional RAM expansions, high-speed
              SSD replacements, and complete operating system optimization to bring your machine
              back to peak performance.
            </p>
          </div>

          <div className="rounded-2xl border border-black/5 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="7" y="2" width="10" height="20" rx="2" />
                <path d="M11 18h2" strokeLinecap="round" />
              </svg>
            </div>
            <h2 className="mt-4 text-xl font-bold text-brand-black">Professional Gadget Repair</h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-500">
              Broken screens, battery degradation, charging port failures, or complex motherboard
              glitches — our experienced on-site technical team uses precision tools to diagnose
              and repair your smartphones and computers quickly.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 py-16">
        <div className="mx-auto max-w-xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-brand-black">Book a Repair</h2>
            <p className="mt-2 text-sm text-neutral-500">
              Fill in a few details and we'll pick up the conversation on WhatsApp.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-brand-black">Name</label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-black/10 px-3.5 py-2.5 text-sm outline-none focus:border-brand-red"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-brand-black">Phone</label>
              <input
                id="phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-black/10 px-3.5 py-2.5 text-sm outline-none focus:border-brand-red"
                placeholder="e.g. 0752 186467"
              />
            </div>
            <div>
              <label htmlFor="device" className="block text-sm font-semibold text-brand-black">Device</label>
              <input
                id="device"
                required
                value={form.device}
                onChange={(e) => setForm({ ...form, device: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-black/10 px-3.5 py-2.5 text-sm outline-none focus:border-brand-red"
                placeholder="e.g. iPhone 13 Pro"
              />
            </div>
            <div>
              <label htmlFor="issue" className="block text-sm font-semibold text-brand-black">Issue</label>
              <textarea
                id="issue"
                required
                rows={3}
                value={form.issue}
                onChange={(e) => setForm({ ...form, issue: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-black/10 px-3.5 py-2.5 text-sm outline-none focus:border-brand-red"
                placeholder="Describe the problem"
              />
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-whatsapp-dark"
            >
              Book a Repair on WhatsApp
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
