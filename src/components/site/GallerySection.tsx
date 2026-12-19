import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { venuePhotos } from "@/content/site";
import { Reveal, SectionHeading } from "./shared";

const gallery = venuePhotos;

export function GallerySection() {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;
  const current = index === null ? undefined : gallery[index];

  const step = useCallback((dir: 1 | -1) => {
    setIndex((i) => (i === null ? i : (i + dir + gallery.length) % gallery.length));
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  return (
    <section id="gallery" className="bg-secondary py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Photo Gallery"
          title="Glimpses of Beautiful Celebrations"
          intro="Real photographs of Harsh Lawn — from our floral entrance and mandap to evening stage celebrations."
        />

        <ul className="mx-auto mt-16 max-w-5xl columns-1 gap-3 sm:columns-2 sm:gap-5">
          {gallery.map((item, i) => (
            <li key={item.caption} className="mb-3 break-inside-avoid sm:mb-5">
              <Reveal delay={(i % 3) * 0.08}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View photo: ${item.caption}`}
                  className="group relative block w-full overflow-hidden border border-gold/25 bg-emerald-deep shadow-luxe outline-offset-4 transition-colors duration-500 hover:border-gold/60 focus-visible:outline-2 focus-visible:outline-gold-deep"
                  style={{ aspectRatio: `${item.photo.width} / ${item.photo.height}` }}
                >
                  <img
                    src={item.photo.src}
                    alt={item.photo.alt}
                    width={item.photo.width}
                    height={item.photo.height}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-t from-emerald-deep/85 via-emerald-deep/15 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-3 border border-gold/0 transition-colors duration-500 group-hover:border-gold/45 group-focus-visible:border-gold/45"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4 text-left text-ivory transition-transform duration-500 sm:p-5">
                    <span className="min-w-0 truncate font-display text-lg tracking-[0.06em] sm:text-xl">
                      {item.caption}
                    </span>
                    <Expand aria-hidden className="size-4 shrink-0 text-gold transition-transform duration-300 group-hover:scale-110" />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Dialog.Root open={open} onOpenChange={(next) => !next && setIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[60] bg-emerald-deep/95 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-0 z-[61] flex flex-col items-center justify-center p-4 text-ivory outline-hidden sm:p-10"
          >
            <Dialog.Title className="sr-only">Photo gallery</Dialog.Title>
            <Dialog.Close
              aria-label="Close gallery"
              className="absolute top-4 right-4 flex size-11 items-center justify-center border border-ivory/30 transition-colors hover:border-gold hover:text-gold sm:top-6 sm:right-6"
            >
              <X className="size-5" />
            </Dialog.Close>

            <div className="relative flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center">
              <AnimatePresence mode="wait">
                {current ? (
                  <motion.img
                    key={current.photo.src}
                    src={current.photo.src}
                    alt={current.photo.alt}
                    width={current.photo.width}
                    height={current.photo.height}
                    className="max-h-full max-w-full object-contain shadow-luxe"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  />
                ) : null}
              </AnimatePresence>
            </div>

            <div className="mt-5 grid w-full max-w-6xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className="flex size-12 items-center justify-center border border-ivory/30 transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronLeft className="size-5" />
              </button>
              <p className="min-w-0 text-center" aria-live="polite">
                <span className="block truncate font-display text-xl tracking-[0.08em]">
                  {current?.caption}
                </span>
                <span className="mt-1 block text-[0.65rem] tracking-[0.3em] text-ivory/60 uppercase">
                  {index === null ? "" : `${index + 1} of ${gallery.length}`}
                </span>
              </p>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className="flex size-12 items-center justify-center border border-ivory/30 transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
