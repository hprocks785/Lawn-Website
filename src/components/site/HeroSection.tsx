import { motion, useScroll, useTransform } from "motion/react";
import { MapPin } from "lucide-react";
import { useRef } from "react";
import { photos, venue } from "@/content/site";
import { LuxeLink } from "./shared";

const lines = ["Where Beautiful Beginnings", "Become Forever Memories"];

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative isolate flex min-h-svh items-center justify-center overflow-hidden bg-emerald-deep text-ivory"
    >
      <motion.div className="absolute inset-0 -z-20" style={{ y: imageY, scale: imageScale }}>
        <img
          src={photos.hero.src}
          alt={photos.hero.alt}
          width={photos.hero.width}
          height={photos.hero.height}
          fetchPriority="high"
          className="kenburns size-full object-cover"
        />
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-b from-emerald-deep/70 via-emerald-deep/30 to-emerald-deep/85"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_45%_at_50%_48%,color-mix(in_oklab,var(--emerald-deep)_72%,transparent),transparent_100%)]"
      />
      {/* Fine gold frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-4 -z-10 border border-gold/25 sm:inset-6"
      />

      <motion.div
        className="mx-auto flex w-full max-w-5xl flex-col items-center px-6 pt-28 pb-28 text-center"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <p className="rise flex items-center gap-4 text-gold" style={{ animationDelay: "0.3s" }}>
          <span aria-hidden className="h-px w-8 bg-gold/70 sm:w-14" />
          <span className="font-display text-xl tracking-[0.5em] uppercase sm:text-2xl">Harsh Lawn</span>
          <span aria-hidden className="h-px w-8 bg-gold/70 sm:w-14" />
        </p>

        <h1 className="mt-8 text-balance text-[2.1rem] leading-[1.12] tracking-[0.05em] uppercase sm:text-5xl md:text-6xl lg:text-7xl [text-shadow:0_2px_30px_var(--emerald-deep)]">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-1">
              <span className="line-rise" style={{ animationDelay: `${0.55 + i * 0.18}s` }}>
                {i === 1 ? <em className="text-gold-gradient font-normal not-italic">{line}</em> : line}
              </span>
            </span>
          ))}
        </h1>

        <p
          className="rise mt-8 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg"
          style={{ animationDelay: "1.05s" }}
        >
          Celebrate life&rsquo;s most precious moments at Harsh Lawn — a beautiful destination for
          weddings, receptions, and unforgettable celebrations.
        </p>

        <div
          className="rise mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
          style={{ animationDelay: "1.25s" }}
        >
          <LuxeLink href="#venue" variant="gold" className="w-full sm:w-auto">
            Explore Our Venue
          </LuxeLink>
          <LuxeLink href="#contact" variant="outline" className="w-full sm:w-auto">
            Enquire for Your Event
          </LuxeLink>
        </div>

        <p
          className="rise mt-12 flex items-center gap-2.5 text-[0.7rem] tracking-[0.3em] text-ivory/75 uppercase"
          style={{ animationDelay: "1.45s" }}
        >
          <MapPin aria-hidden className="size-3.5 text-gold" />
          {venue.locality}
        </p>
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll to about Harsh Lawn"
        className="rise absolute bottom-9 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-ivory/70 transition-colors hover:text-gold"
        style={{ animationDelay: "1.8s" }}
      >
        <span className="flex h-11 w-6 justify-center rounded-full border border-current pt-2">
          <span className="scroll-dot size-1 rounded-full bg-gold" />
        </span>
        <span className="text-[0.6rem] tracking-[0.4em] uppercase">Scroll</span>
      </a>
    </section>
  );
}
