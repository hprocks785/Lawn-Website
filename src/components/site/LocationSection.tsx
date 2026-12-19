import { MapPin, Navigation } from "lucide-react";
import { venue } from "@/content/site";
import { LuxeLink, Ornament, Reveal } from "./shared";

const query = encodeURIComponent(venue.mapQuery);
const embedUrl = `https://www.google.com/maps?q=${query}&z=13&output=embed`;
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${query}`;

export function LocationSection() {
  return (
    <section id="location" className="bg-background py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-6 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-0">
        <Reveal className="relative z-10 flex flex-col justify-center bg-emerald px-8 py-14 text-ivory shadow-luxe sm:px-12 lg:my-10 lg:-mr-16">
          <p className="eyebrow text-gold">Location</p>
          <h2 className="mt-5 text-balance text-3xl leading-[1.15] tracking-[0.06em] uppercase sm:text-4xl">
            Find Us &amp; Celebrate With Us
          </h2>
          <Ornament className="mt-6" />
          <address className="mt-8 flex gap-4 not-italic">
            <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-gold" strokeWidth={1.3} />
            <span>
              <span className="block font-display text-2xl tracking-[0.2em] uppercase">
                {venue.name}
              </span>
              {venue.addressLines.map((line) => (
                <span key={line} className="mt-1 block text-base leading-relaxed text-ivory/80">
                  {line}
                </span>
              ))}
            </span>
          </address>
          <LuxeLink href={directionsUrl} external className="mt-10 self-start">
            <span className="inline-flex items-center gap-2">
              <Navigation aria-hidden className="size-3.5" />
              Get Directions
            </span>
          </LuxeLink>
        </Reveal>

        <Reveal delay={0.15} className="relative min-h-[22rem] overflow-hidden border border-gold/40 lg:min-h-[34rem]">
          <iframe
            title="Map of Aunrihar, Ghazipur, Uttar Pradesh"
            src={embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0 grayscale-[35%] sepia-[18%]"
          />
        </Reveal>
      </div>
    </section>
  );
}
