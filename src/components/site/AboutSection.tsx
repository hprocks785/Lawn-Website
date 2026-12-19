import { motion, useScroll, useTransform } from "motion/react";
import { Flower2, Gem, Users } from "lucide-react";
import { useRef } from "react";
import { photos } from "@/content/site";
import { ImageReveal, Ornament, Reveal } from "./shared";

const highlights = [
  { icon: Flower2, label: "Wedding Celebrations" },
  { icon: Users, label: "Family & Social Gatherings" },
  { icon: Gem, label: "Grand & Intimate Events" },
];

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const accentY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-background py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <motion.div
            aria-hidden
            style={{ y: accentY }}
            className="absolute -top-6 -left-4 h-full w-full border border-gold/60 sm:-top-8 sm:-left-8"
          />
          <ImageReveal className="relative aspect-[4/5] shadow-luxe">
            <img
              src={photos.about.src}
              alt={photos.about.alt}
              width={photos.about.width}
              height={photos.about.height}
              loading="lazy"
              className="size-full object-cover"
            />
          </ImageReveal>
          <Reveal
            delay={0.4}
            className="absolute -right-3 -bottom-8 bg-emerald px-7 py-6 text-ivory shadow-luxe sm:-right-8"
          >
            <p className="font-display text-2xl tracking-[0.2em] uppercase">Aunrihar</p>
            <p className="mt-1 text-[0.62rem] tracking-[0.34em] text-gold uppercase">
              Ghazipur · Uttar Pradesh
            </p>
          </Reveal>
        </div>

        <div className="pt-6 lg:pt-0">
          <Reveal className="flex flex-col items-start gap-5">
            <p className="eyebrow text-gold-deep">About Harsh Lawn</p>
            <h2 className="text-balance text-3xl leading-[1.15] tracking-[0.06em] text-emerald uppercase sm:text-4xl lg:text-5xl">
              An Exceptional Setting for Your Special Moments
            </h2>
            <Ornament />
          </Reveal>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <Reveal delay={0.1}>
              <p>
                Welcome to Harsh Lawn, a welcoming event and wedding destination located in
                Aunrihar, Ghazipur, Uttar Pradesh.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p>
                Designed for memorable gatherings and meaningful celebrations, Harsh Lawn provides
                a beautiful setting for weddings, receptions, family functions, and community
                events.
              </p>
            </Reveal>
            <Reveal delay={0.26}>
              <p className="font-display text-xl leading-snug text-emerald italic sm:text-2xl">
                Whether you are planning a grand wedding celebration or an intimate family
                gathering, Harsh Lawn is a place where special moments become lifelong memories.
              </p>
            </Reveal>
          </div>

          <ul className="mt-10 grid gap-4 border-t border-border pt-8 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, label }, i) => (
              <li key={label}>
                <Reveal delay={0.1 * i} className="flex items-center gap-4 sm:flex-col sm:items-start">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold/70 text-gold-deep">
                    <Icon aria-hidden className="size-5" strokeWidth={1.3} />
                  </span>
                  <span className="text-sm font-normal tracking-[0.14em] text-emerald uppercase">
                    {label}
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
