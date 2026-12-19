import { photos, type Photo } from "@/content/site";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./shared";

const occasions: { name: string; photo: Photo; span: string }[] = [
  { name: "Traditional Indian Weddings", photo: photos.wedding, span: "lg:col-span-5 lg:row-span-2" },
  { name: "Wedding Receptions", photo: photos.reception, span: "lg:col-span-4" },
  { name: "Engagement Ceremonies", photo: photos.engagement, span: "lg:col-span-3" },
  { name: "Anniversary Celebrations", photo: photos.anniversary, span: "lg:col-span-3" },
  { name: "Birthday Parties", photo: photos.birthday, span: "lg:col-span-4" },
  { name: "Family Functions", photo: photos.family, span: "lg:col-span-7" },
  { name: "Community Gatherings", photo: photos.community, span: "sm:col-span-2 lg:col-span-5" },
];

export function CelebrationSection() {
  return (
    <section id="celebrations" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Celebrations & Special Occasions"
          title="Every Celebration Deserves a Beautiful Setting"
        />
        <ul className="mt-16 grid auto-rows-[15rem] gap-4 sm:grid-cols-2 sm:gap-5 lg:auto-rows-[17rem] lg:grid-cols-12">
          {occasions.map((occasion, i) => (
            <li key={occasion.name} className={cn("min-h-0", occasion.span)}>
              <Reveal delay={(i % 3) * 0.1} className="h-full">
                <figure
                  tabIndex={0}
                  className="group relative h-full overflow-hidden bg-emerald-deep outline-offset-4 focus-visible:outline-2 focus-visible:outline-gold-deep"
                >
                  <img
                    src={occasion.photo.src}
                    alt={occasion.photo.alt}
                    width={occasion.photo.width}
                    height={occasion.photo.height}
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110 group-focus-visible:scale-110"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-t from-emerald-deep/85 via-emerald-deep/10 to-transparent transition-opacity duration-700 group-hover:opacity-0 group-focus-visible:opacity-0"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-emerald-deep/70 opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-3 scale-95 border border-gold/70 opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                  />
                  <figcaption className="absolute inset-0 flex items-end p-5 text-ivory transition-all duration-700 group-hover:items-center group-hover:justify-center group-hover:text-center group-focus-visible:items-center group-focus-visible:justify-center group-focus-visible:text-center sm:p-6">
                    <span className="flex flex-col gap-2 group-hover:items-center group-focus-visible:items-center">
                      <span className="eyebrow text-gold">0{i + 1}</span>
                      <span className="font-display text-xl leading-tight tracking-[0.06em] sm:text-2xl">
                        {occasion.name}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
