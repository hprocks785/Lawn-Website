import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { PointerEvent } from "react";
import { photos, type Photo } from "@/content/site";
import { Reveal, SectionHeading } from "./shared";

const cards: { title: string; lines: string[]; photo: Photo }[] = [
  {
    title: "Wedding Celebrations",
    lines: [
      "A beautiful setting for traditional and contemporary Indian weddings.",
      "Space for memorable wedding ceremonies and celebrations.",
    ],
    photo: photos.wedding,
  },
  {
    title: "Wedding Receptions",
    lines: ["An elegant environment for welcoming guests and celebrating together."],
    photo: photos.reception,
  },
  {
    title: "Family Functions",
    lines: ["A welcoming destination for birthdays, anniversaries, and family gatherings."],
    photo: photos.family,
  },
  {
    title: "Social & Community Events",
    lines: ["A venue for special gatherings and celebrations."],
    photo: photos.community,
  },
];

function TiltCard({ card, index }: { card: (typeof cards)[number]; index: number }) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), { stiffness: 150, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 18 });
  const shineX = useTransform(px, [-0.5, 0.5], ["0%", "100%"]);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <Reveal delay={index * 0.12} className="[perspective:1200px]">
      <motion.article
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative aspect-[3/4] overflow-hidden border border-gold/25 bg-emerald-deep shadow-luxe"
      >
        <img
          src={card.photo.src}
          alt={card.photo.alt}
          width={card.photo.width}
          height={card.photo.height}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-emerald-deep via-emerald-deep/45 to-transparent"
        />
        <motion.div
          aria-hidden
          style={{ left: shineX }}
          className="absolute inset-y-0 w-1/2 -translate-x-1/2 bg-linear-to-r from-transparent via-ivory/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <div
          aria-hidden
          className="absolute inset-3 border border-gold/0 transition-colors duration-700 group-hover:border-gold/50"
        />
        <div
          className="absolute inset-x-0 bottom-0 p-6 text-ivory sm:p-7"
          style={{ transform: "translateZ(40px)" }}
        >
          <p className="font-display text-sm tracking-[0.3em] text-gold">0{index + 1}</p>
          <h3 className="mt-2 text-2xl leading-tight tracking-[0.04em]">{card.title}</h3>
          <span
            aria-hidden
            className="mt-4 block h-px w-10 bg-gold transition-all duration-700 group-hover:w-20"
          />
          <div className="mt-4 space-y-2 text-sm leading-relaxed text-ivory/80">
            {card.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

export function VenueSection() {
  return (
    <section id="venue" className="relative overflow-hidden bg-emerald py-24 text-ivory sm:py-32">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--gold)_14%,transparent),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          tone="dark"
          eyebrow="Our Venue"
          title="The Perfect Place to Celebrate"
          intro="One welcoming setting for the occasions that matter most to you and your family."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, i) => (
            <TiltCard key={card.title} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
