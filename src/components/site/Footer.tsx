import { MapPin, Phone } from "lucide-react";
import { contacts, formatPhone, navLinks, telHref } from "@/content/site";
import { Wordmark } from "./shared";

const quickLinks = navLinks.filter((l) => l.label !== "Celebrations");

export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:grid-cols-2 sm:px-8 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
        <div>
          <Wordmark />
          <p className="mt-6 max-w-xs font-display text-xl leading-snug text-ivory/80 italic">
            Creating beautiful settings for life&rsquo;s most memorable celebrations.
          </p>
        </div>
        <nav aria-label="Footer">
          <h3 className="eyebrow text-gold">Quick Links</h3>
          <ul className="mt-6 space-y-3">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-ivory/75 transition-colors hover:text-gold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="eyebrow text-gold">Contact</h3>
          <ul className="mt-6 space-y-4">
            {contacts.map((c) => (
              <li key={c.phone}>
                <a href={telHref(c.phone)} className="group flex gap-3 text-sm text-ivory/75 transition-colors hover:text-gold">
                  <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.3} />
                  <span>
                    <span className="block text-ivory">{c.name}</span>
                    <span className="tracking-[0.12em]">{formatPhone(c.phone)}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow text-gold">Location</h3>
          <p className="mt-6 flex gap-3 text-sm leading-relaxed text-ivory/75">
            <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.3} />
            Aunrihar, Ghazipur, Uttar Pradesh, India.
          </p>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <p className="mx-auto max-w-7xl px-6 py-6 text-center text-xs tracking-[0.18em] text-ivory/55 sm:px-8">
          © 2026 Harsh Lawn. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
