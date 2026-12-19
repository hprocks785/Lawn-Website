import { Flower2, HeartHandshake, MapPin, Sparkles, Users } from "lucide-react";
import { Reveal, SectionHeading } from "./shared";

const reasons = [
  { icon: MapPin, title: "Convenient Location", text: "In Aunrihar, Ghazipur." },
  { icon: Users, title: "Large & Intimate Gatherings", text: "Suitable for celebrations of different sizes." },
  { icon: Flower2, title: "Weddings & Receptions", text: "A setting for wedding and reception celebrations." },
  { icon: HeartHandshake, title: "Family & Community Functions", text: "A place for families and communities to come together." },
  { icon: Sparkles, title: "A Dedicated Venue", text: "A venue devoted to special occasions." },
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-emerald-deep py-24 text-ivory sm:py-32">
      <div
        aria-hidden
        className="float-slow absolute -top-24 -right-24 size-96 rounded-full border border-gold/15"
      />
      <div
        aria-hidden
        className="float-slow absolute -bottom-32 -left-20 size-[28rem] rounded-full border border-gold/10"
        style={{ animationDelay: "-4s" }}
      />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          tone="dark"
          eyebrow="Why Choose Harsh Lawn"
          title="Make Your Special Day Truly Memorable"
        />
        <ul className="mt-16 grid gap-px overflow-hidden border border-gold/20 bg-gold/20 sm:grid-cols-2 lg:grid-cols-5">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="group bg-emerald-deep sm:last:col-span-2 lg:last:col-span-1">
              <Reveal
                delay={i * 0.08}
                className="flex h-full flex-col items-center gap-5 px-6 py-12 text-center transition-colors duration-700 group-hover:bg-emerald"
              >
                <span className="flex size-16 items-center justify-center rounded-full border border-gold/50 text-gold transition-all duration-700 group-hover:-translate-y-1.5 group-hover:border-gold group-hover:bg-gold group-hover:text-emerald-deep">
                  <Icon aria-hidden className="size-6" strokeWidth={1.2} />
                </span>
                <h3 className="text-xl leading-snug tracking-[0.04em]">{title}</h3>
                <span aria-hidden className="h-px w-8 bg-gold/60 transition-all duration-700 group-hover:w-14" />
                <p className="text-sm leading-relaxed text-ivory/70">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
