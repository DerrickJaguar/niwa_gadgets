import { motion } from "framer-motion";

export default function PageHero({
  title,
  subtitle,
  image,
  imageWebp,
}: {
  title: string;
  subtitle: string;
  image: string;
  imageWebp?: string;
}) {
  return (
    <section className="bg-grain relative overflow-hidden bg-brand-black text-white">
      <div className="absolute inset-0">
        <picture>
          {imageWebp && <source srcSet={imageWebp} type="image/webp" />}
          <img src={image} alt="" className="h-full w-full object-cover object-top opacity-30" />
        </picture>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/88 to-brand-black/70" />
      <div className="pointer-events-none absolute -left-1/4 top-0 h-full w-2/3 bg-[radial-gradient(ellipse_at_top_left,_rgba(218,31,38,0.38),_transparent_60%)]" />

      <div className="relative mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 sm:py-32">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl font-bold tracking-tight sm:text-6xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-5 max-w-xl text-lg text-white/65"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
