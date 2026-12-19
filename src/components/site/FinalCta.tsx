import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { photos } from "@/content/site";
import { LuxeLink, Ornament, Reveal } from "./shared";

export function FinalCta() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-emerald-deep py-32 text-ivory sm:py-44">
      <motion.div className="absolute inset-0 -z-20 scale-125" style={{ y }}>
        <img
          src={photos.cta.src}
          alt={photos.cta.alt}
          width={photos.cta.width}
          height={photos.cta.height}
          loading="lazy"
          className="size-full object-cover"
        />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-emerald-deep/70" />
      <div aria-hidden className="pointer-events-none absolute inset-4 -z-10 border border-gold/30 sm:inset-8" />
      <Reveal className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center">
        <Ornament />
        <h2 className="text-balance text-3xl leading-[1.2] tracking-[0.08em] uppercase sm:text-5xl lg:text-6xl">
          Your Celebration. Your Memories. <span className="text-gold-gradient">Our Venue.</span>
        </h2>
        <p className="font-display text-xl text-ivory/85 italic sm:text-2xl">
          Let Harsh Lawn be a part of your most special moments.
        </p>
        <LuxeLink href="#contact" className="mt-4">
          Contact Us Today
        </LuxeLink>
      </Reveal>
    </section>
  );
}
