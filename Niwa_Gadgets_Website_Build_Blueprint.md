# Niwa Gadgets — Website Build Blueprint

**Client:** Niwa Gadgets
**Location:** Shop PD117, Pioneer Mall, Kampala Road, Kampala, Uganda
**Deliverable:** A modern, responsive retail + service website that converts social media traffic into structured web leads.
**Version:** 1.0

---

## 1. Project Overview

Niwa Gadgets currently lives on social media (TikTok, Instagram, X). The goal of this website is to give the business a permanent, professional home online — a single link the shop can put in every bio, video, and message — where customers can browse stock, understand the services, trust the brand, and reach the sales desk in one tap.

This is a **lead-generation and catalog site first**, not a full checkout store. Because UK-used stock changes daily and prices shift, the primary "buy" action funnels customers to WhatsApp to confirm availability and lock in pricing with a real person. This keeps the site low-maintenance while still driving real sales conversations.

### Primary goals
- Turn social followers into contactable leads.
- Present the "Clean Stock" promise clearly so buyers trust UK-used devices.
- Make the WhatsApp sales desk reachable from every page in one tap.
- Advertise the repair and upgrade services as a second revenue stream.
- Look modern and credible on a phone, since most Ugandan traffic is mobile.

### Success metrics
- Number of WhatsApp click-throughs per week.
- Number of "Book a Repair" clicks.
- Time on site and catalog page views.
- Return visits from social bio links.

---

## 2. Recommended Technology Stack

There are two sensible paths. Pick based on budget and who maintains the site.

### Option A — Recommended: Modern static/JAMstack build
Best balance of speed, low cost, and a professional custom look.

- **Framework:** Next.js (React) or Astro. Astro is lighter and ideal for a mostly-content site; Next.js is better if you later add real e-commerce.
- **Styling:** Tailwind CSS for a clean, consistent, mobile-first design system.
- **Content management:** Sanity, Contentful, or a simple Markdown/JSON file the shop can edit, so staff can add products without a developer.
- **Hosting:** Vercel or Netlify (both have generous free tiers and fast global delivery, which matters for East African load times).
- **Forms/leads:** Netlify Forms or Formspree to capture repair bookings and enquiries without a backend.

### Option B — Simpler: WordPress + WooCommerce
Best if the shop wants to manage everything themselves through a familiar dashboard, or add a real cart later.

- **CMS:** WordPress with a fast, modern theme (e.g. Astra or Kadence).
- **Store:** WooCommerce for product listings (can run in "catalog mode" with WhatsApp buttons instead of checkout).
- **Hosting:** A reputable host with good East Africa performance and SSL included.
- **Trade-off:** Cheaper to start and self-manageable, but needs regular plugin/security updates.

> **Recommendation:** Go with **Option A (Astro or Next.js)** for a faster, cleaner, more premium feel that matches the "premium gadgets" positioning. Use a lightweight CMS so staff can update stock without touching code.

---

## 3. Site Architecture (Sitemap)

```
Home
├── Shop / Catalog
│   ├── Smartphones (Brand New & UK-Used)
│   ├── Computers & Laptops
│   └── Tech Accessories
├── Services
│   ├── Hardware & Performance Upgrades
│   └── Professional Gadget Repair
├── About / Why Niwa (Clean Stock promise, trust)
├── Contact / Visit Us
└── Global elements
    ├── Sticky WhatsApp button (all pages)
    ├── Header navigation
    └── Footer (contact, socials, hours, map)
```

Keep it to **five core pages**. A gadget shop does not need more, and fewer pages means faster load and easier maintenance.

---

## 4. Page-by-Page Specification

### 4.1 Home Page

The home page must communicate — within three seconds — *what the shop sells, that the stock is trustworthy, and how to reach them*.

**Hero section**
- Headline: *"Your Trusted Plug for Premium Gadgets & Expert Repairs in Kampala."*
- Subheadline: *"Discover brand new and pristine, scratch-free UK-used smartphones, laptops, and accessories. Backed by expert technical support and countrywide delivery."*
- Primary CTA button: **[ Browse Our Catalog ]** → Shop page.
- Secondary CTA button: **[ Book a Repair ]** → WhatsApp / Services page.
- Background: a high-quality photo or short muted video of real stock (pull from the TikTok walkarounds).

**Value pillars** (three cards, icon + short text)
1. **Strict Quality Control** — Every UK-used device is hand-verified to be dent-free and structurally sound. No exceptions.
2. **Region-Wide Shipping** — Fast, reliable delivery directly from the Kampala hub to any destination across Uganda and East Africa.
3. **On-Site Technicians** — Don't just buy — maintain. The team handles hardware upgrades and complex overhauls right in the shop.

**Featured stock strip** — 4–8 device cards (photo, name, "Check Availability via WhatsApp" button). Manually curated highlights.

**Social proof band** — Embed a few recent TikTok/Instagram posts, or a follower-count callout, to show the shop is active and trusted.

**Repair teaser** — A short section pointing to Services with a "Book a Repair" CTA.

**Trust footer** — Address, hours, phone numbers, social links, embedded Google Map of Pioneer Mall.

---

### 4.2 Shop / Catalog Page

A browsable grid of devices. This is **catalog mode**, not a checkout — the goal is to move the customer to WhatsApp.

**Filter tabs**
- **Smartphones** — Brand New & UK-Used iPhones, Samsung, and more.
- **Computers & Laptops** — Business laptops, student notebooks, and performance machines.
- **Tech Accessories** — Chargers, premium cases, storage, and peripherals.

**Each product card shows**
- Device photo (clean, well-lit).
- Device name and short spec (storage, condition: Brand New / UK-Used).
- Optional "from" price or "Ask for today's price."
- A **[ Check Availability via WhatsApp ]** button that opens a pre-filled message, e.g. *"Hi Niwa Gadgets, is the [Device Name] still available? What's the price today?"*

**Availability disclaimer** (shown near the top or on each card):
> *Note: Our UK-used inventory moves exceptionally fast due to high demand. Please click "Check Availability via WhatsApp" on any device card to instantly confirm color options and lock in current daily pricing with our sales desk.*

**Design notes**
- Load fast: compress images, lazy-load below-the-fold cards.
- Search box and a simple sort (newest, price) if the catalog grows.
- Make cards tappable and thumb-friendly for mobile.

---

### 4.3 Services Page

Positions Niwa as more than a reseller — a place to *maintain* devices too.

**Service 1 — Hardware & Performance Upgrades**
> Is your laptop slowing down? We specialize in professional RAM expansions, high-speed SSD replacements, and complete operating system optimization to bring your machine back to peak performance.

**Service 2 — Professional Gadget Repair**
> Broken screens, battery degradation, charging port failures, or complex motherboard glitches — our experienced on-site technical team uses precision tools to diagnose and repair your smartphones and computers quickly.

**Booking flow**
- A simple form (name, phone, device, issue) → sends to email/WhatsApp.
- A prominent **[ Book a Repair on WhatsApp ]** button as the fast path.

---

### 4.4 About / Why Niwa Page

Builds the trust that sells UK-used devices. Cover:
- The **"Clean Stock" promise** — all secondhand and UK-used devices undergo strict quality vetting to guarantee they are 100% clean, scratch-free, and dent-free.
- Who the team is and the on-site technician expertise.
- Logistics reach: local pickup, countrywide shipping across Uganda, and cross-border delivery across East Africa.
- A short brand story to make the business feel real and permanent.

---

### 4.5 Contact / Visit Us Page & Footer

**Heading:** Visit Us Today or Order Online

**Body:** Locate the physical storefront at Shop PD117 inside Pioneer Mall on Kampala Road. Drop off your device for an assessment or browse physical stock in person.

**Contact block**
- **Address:** Shop PD117, Pioneer Mall, Kampala Road, Kampala, Uganda.
- **Hours:** Monday to Sunday, 8:00 AM – 7:00 PM (EAT).
- **Primary line (Airtel / WhatsApp):** +256 752 186467
- **Secondary line (MTN):** +256 782 949542
- **Socials:** TikTok (@niwagadgets), Instagram (@niwagadgets), X (@NiwaGadgets1).
- **Embedded Google Map** pinned to Pioneer Mall.

**Footer copyright:** © 2026 Niwa Gadgets. All Rights Reserved. Designed for maximum reliability across East Africa.

---

## 5. Design System

A gadget brand should feel clean, modern, and premium — not cluttered.

### Colour palette (suggested)
- **Primary / brand:** a strong, confident colour (deep blue or near-black) for headers and CTAs.
- **Accent:** one bright colour (electric green or orange) reserved for CTA buttons and highlights — WhatsApp green works naturally for the "Check Availability" buttons.
- **Neutrals:** white, light grey backgrounds, dark grey text for readability.
- Keep it to **2 brand colours + neutrals**. Restraint reads as premium.

### Typography
- One clean modern sans-serif (e.g. Inter, Poppins, or Manrope) for both headings and body.
- Large, bold headlines; generous line spacing; comfortable font sizes on mobile.

### Components to build
- Sticky header with logo + nav + a small WhatsApp icon.
- **Floating WhatsApp button** fixed to the bottom-right on every page.
- Reusable product card.
- Value-pillar card.
- CTA buttons (primary filled, secondary outline).
- Service block with icon.
- Footer with map, socials, and contact.

### Imagery
- Use real, high-resolution device photos (Instagram is already the source).
- Consistent backgrounds and lighting across product shots for a "premium shelf" look.
- Compress every image (WebP format) so the site loads fast on mobile data.

---

## 6. Key Features & Functionality

- **One-tap WhatsApp everywhere** — pre-filled messages so customers don't have to type. This is the core conversion mechanism.
- **Click-to-call** phone numbers (tappable on mobile).
- **Catalog with filters** by category and condition.
- **Repair booking form** → email + WhatsApp.
- **Social embeds** to show the shop is active and reduce scam fears.
- **Google Map + directions** to Pioneer Mall.
- **Simple CMS** so staff add/remove stock without a developer.
- **SEO basics** so the shop appears in "phones in Kampala" searches.
- **Fast performance** tuned for mobile data speeds.
- **SSL/HTTPS** for trust and security.

---

## 7. Responsive & Performance Requirements

- **Mobile-first.** The majority of visitors will be on phones — design for a ~380px screen first, then scale up.
- Test on low-end Android devices and slower connections.
- Target a Lighthouse performance score of 85+.
- Lazy-load images; use WebP; minimise scripts.
- Tap targets at least 44px; no tiny buttons.

---

## 8. SEO & Local Discovery

- **Google Business Profile** — set up/claim the listing for "Niwa Gadgets, Pioneer Mall" so the shop appears in Google Maps and local search. This is often more valuable than the website itself for a physical shop.
- Page titles and meta descriptions targeting terms like *"buy iPhone Kampala," "UK used phones Uganda," "laptop repair Kampala."*
- Descriptive alt text on product images.
- Structured data (LocalBusiness schema) with address, hours, phone.
- A clean sitemap and fast load speeds (Google ranks fast mobile sites higher).

---

## 9. Integrations

- **WhatsApp Click-to-Chat** using `https://wa.me/256752186467?text=...` links with pre-filled messages.
- **Social channels** linked in header/footer and embedded on the home page.
- **Google Maps** embed for location.
- **Analytics** (Google Analytics or a lightweight privacy-friendly tool like Plausible) to track clicks and traffic.
- Optional later: **Meta Pixel / TikTok Pixel** to retarget social visitors with ads.

---

## 10. Content Checklist (to gather before building)

- [ ] Logo file (vector/PNG, high-res).
- [ ] Brand colours (if any already used).
- [ ] 20–40 clean product photos across the three categories.
- [ ] Short "About" write-up / brand story.
- [ ] Confirmed phone numbers and WhatsApp line.
- [ ] Any customer testimonials or screenshots of happy buyers.
- [ ] A few TikTok/Instagram post links to embed.

---

## 11. Suggested Build Roadmap

**Phase 1 — Foundation (Week 1)**
Set up the project, hosting, design system, header/footer, and the sticky WhatsApp button.

**Phase 2 — Core pages (Weeks 1–2)**
Build Home, Contact, About, and Services with final copy.

**Phase 3 — Catalog (Week 2)**
Build the Shop page, product card component, filters, and WhatsApp pre-filled links. Load initial stock.

**Phase 4 — Polish & launch (Week 3)**
SEO tags, Google Business Profile, analytics, performance tuning, testing on real phones, then go live.

**Phase 5 — Handover & training (Week 3)**
Show staff how to add/edit products, and hand over a short maintenance guide.

---

## 12. Ongoing Maintenance

- Update stock regularly (or the catalog loses credibility).
- Keep the software/plugins updated for security.
- Renew hosting and domain annually.
- Review analytics monthly to see which devices and pages drive the most WhatsApp clicks.
- Refresh featured stock and social embeds so the site always looks active.

---

*Prepared as a build specification for the Niwa Gadgets website project. Copy and data drawn from the client brief.*
