import { ClientOnly } from "@tanstack/react-router";
import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { photos } from "@/content/site";
import { Ornament } from "./shared";

const MandapScene = lazy(() => import("./MandapScene"));

const chapters = [
  {
    title: "The Mandap",
    text: "A setting made for the moment two families become one.",
  },
  {
    title: "The Celebration",
    text: "Flowers, light and the warmth of everyone you love, gathered in one place.",
  },
  {
    title: "The Memory",
    text: "An evening that stays with you long after the last lamp is lit.",
  },
];

function Chapter({
  progress,
  index,
  title,
  text,
}: {
  progress: MotionValue<number>;
  index: number;
  title: string;
  text: string;
}) {
  const step = 1 / chapters.length;
  const start = index * step;
  const first = index === 0;
  const last = index === chapters.length - 1;
  const end = start + step;
  // Each chapter fades in after the previous one has fully faded out.
  const opacity = useTransform(
    progress,
    first ? [0, end - 0.07, end - 0.02] : last ? [start, start + 0.06, 1] : [start, start + 0.06, end - 0.07, end - 0.02],
    first ? [1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(progress, [start, start + 0.06], [first ? 0 : 30, 0]);

  return (
    <motion.div style={{ opacity, y }} className="absolute inset-x-0 bottom-0">
      <p className="font-display text-sm tracking-[0.3em] text-gold">
        0{index + 1} / 0{chapters.length}
      </p>
      <h3 className="mt-3 text-4xl tracking-[0.05em] text-ivory sm:text-5xl">{title}</h3>
      <p className="mt-4 max-w-sm text-base leading-relaxed text-ivory/80 sm:text-lg">{text}</p>
    </motion.div>
  );
}

function Fallback() {
  return (
    <div className="absolute inset-0">
      <img
        src={photos.wedding.src}
        alt={photos.wedding.alt}
        width={photos.wedding.width}
        height={photos.wedding.height}
        loading="lazy"
        className="size-full object-cover opacity-70"
      />
    </div>
  );
}

export function Experience3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const inView = useInView(stageRef, { margin: "200px 0px" });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const barScale = useTransform(scrollYProgress, [0, 1], [0.04, 1]);
  const [mode, setMode] = useState<"pending" | "scene" | "photo">("pending");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setMode("photo");
      return;
    }
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
      setMode(gl ? "scene" : "photo");
    } catch {
      setMode("photo");
    }
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="An immersive glimpse of a celebration"
      className="relative h-[260vh] bg-emerald-deep text-ivory"
    >
      <div ref={stageRef} className="sticky top-0 h-svh overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,color-mix(in_oklab,var(--gold)_22%,transparent),transparent_62%)]"
        />

        <div
          className="absolute inset-0 transition-opacity duration-[1600ms]"
          style={{ opacity: mode === "photo" || ready ? 1 : 0 }}
          {...(ready ? { "data-scene-ready": "" } : {})}
        >
          {mode === "photo" ? <Fallback /> : null}
          {mode === "scene" ? (
            <ClientOnly fallback={null}>
              <Suspense fallback={null}>
                <MandapScene progress={scrollYProgress} active={inView} onReady={() => setReady(true)} />
              </Suspense>
            </ClientOnly>
          ) : null}
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-emerald-deep/85 via-transparent via-55% to-emerald-deep"
        />

        <div className="pointer-events-none absolute inset-0 mx-auto flex max-w-7xl flex-col justify-between px-6 pt-24 pb-12 sm:px-8 sm:pt-28 sm:pb-16">
          <div className="flex flex-col items-center gap-4 text-center">
            <p className="eyebrow text-gold">The Experience</p>
            <h2 className="text-balance text-3xl tracking-[0.06em] uppercase sm:text-4xl lg:text-5xl">
              Step Into the Celebration
            </h2>
            <Ornament />
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
            <div className="relative h-52 sm:h-56">
              {chapters.map((chapter, i) => (
                <Chapter key={chapter.title} progress={scrollYProgress} index={i} {...chapter} />
              ))}
            </div>
            <div className="flex flex-col items-center gap-3 pb-1">
              <span className="relative block h-28 w-px bg-ivory/20">
                <motion.span
                  className="absolute inset-0 origin-top bg-gold"
                  style={{ scaleY: barScale }}
                />
              </span>
              <span className="text-[0.6rem] tracking-[0.35em] text-ivory/60 uppercase [writing-mode:vertical-rl]">
                Scroll
              </span>
            </div>
          </div>
        </div>

        <p className="pointer-events-none absolute inset-x-0 bottom-3 px-6 text-center text-[0.62rem] tracking-[0.2em] text-ivory/45 uppercase">
          Artistic 3D illustration — not a depiction of the actual venue
        </p>
      </div>
    </section>
  );
}
