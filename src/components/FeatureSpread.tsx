import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";

export default function FeatureSpread({
  eyebrow,
  title,
  description,
  image,
  reverse = false,
  dark = false,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
  dark?: boolean;
  action?: ReactNode;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-28, 28]);

  return (
    <section className={dark ? "bg-brand-black text-white" : "bg-white text-brand-black"}>
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
        <div
          className={`grid items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-20 ${
            reverse ? "md:[&>*:first-child]:order-2" : ""
          }`}
        >
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-red">{eyebrow}</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
              {title}
            </h2>
            <p className={`mt-5 max-w-md text-base leading-relaxed sm:text-lg ${dark ? "text-white/60" : "text-neutral-500"}`}>
              {description}
            </p>
            {action && <div className="mt-8">{action}</div>}
          </Reveal>
          <Reveal delay={0.1} y={40}>
            <div
              ref={frameRef}
              className="relative h-[340px] overflow-hidden rounded-[2rem] bg-neutral-100 shadow-2xl sm:h-[420px] md:h-[480px]"
            >
              <motion.img
                style={{ y }}
                src={image}
                alt=""
                className="absolute inset-x-0 -top-10 -bottom-10 h-[calc(100%+80px)] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
