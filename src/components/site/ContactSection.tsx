import { Phone } from "lucide-react";
import { contacts, formatPhone, telHref } from "@/content/site";
import { cn } from "@/lib/utils";
import { BookingForm } from "./BookingForm";
import { Ornament, Reveal, luxeButtonClass } from "./shared";

export function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden bg-secondary py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal className="flex flex-col items-start gap-5">
            <p className="eyebrow text-gold-deep">Contact &amp; Booking Enquiry</p>
            <h2 className="text-balance text-3xl leading-[1.15] tracking-[0.06em] text-emerald uppercase sm:text-4xl lg:text-5xl">
              Let&rsquo;s Make Your Celebration Unforgettable
            </h2>
            <Ornament />
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Planning a wedding, reception, or special occasion? Get in touch with us to discuss
              your event requirements and booking enquiries.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-5">
            {contacts.map((c, i) => (
              <li key={c.phone}>
                <Reveal
                  delay={0.1 * i}
                  className="group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 border border-gold/40 bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-luxe sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:p-7"
                >
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-emerald text-gold">
                    <Phone aria-hidden className="size-5" strokeWidth={1.3} />
                  </span>
                  <div className="min-w-0">
                    <p className="eyebrow text-[0.6rem] text-gold-deep">Contact Person {i + 1}</p>
                    <p className="mt-1.5 truncate font-display text-2xl text-emerald">{c.name}</p>
                    <p className="mt-1 text-lg font-normal tracking-[0.14em] text-foreground">
                      {formatPhone(c.phone)}
                    </p>
                  </div>
                  <a
                    href={telHref(c.phone)}
                    aria-label={`Call ${c.name} on ${c.phone}`}
                    className={cn(luxeButtonClass("gold"), "col-span-2 px-6 sm:col-span-1")}
                  >
                    Call Now
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal delay={0.15}>
          <BookingForm />
        </Reveal>
      </div>
    </section>
  );
}
