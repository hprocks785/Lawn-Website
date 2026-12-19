import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks } from "@/content/site";
import { cn } from "@/lib/utils";
import { Wordmark } from "./shared";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-ivory transition-all duration-700",
        scrolled || open
          ? "border-b border-gold/20 bg-emerald-deep/92 py-3 shadow-luxe backdrop-blur-md"
          : "border-b border-transparent bg-linear-to-b from-emerald-deep/70 to-transparent py-5",
      )}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-6 px-5 sm:px-8">
        <a href="#home" aria-label="Harsh Lawn — home" className="min-w-0" onClick={() => setOpen(false)}>
          <Wordmark compact />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-2 text-[0.7rem] tracking-[0.24em] text-ivory/85 uppercase transition-colors duration-300 hover:text-gold"
            >
              {link.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
            </a>
          ))}
          <a
            href="#contact"
            className="ml-2 border border-gold bg-gold px-6 py-3 text-[0.7rem] font-medium tracking-[0.24em] text-emerald-deep uppercase transition-all duration-500 hover:bg-transparent hover:text-gold"
          >
            Enquire Now
          </a>
        </nav>

        <button
          type="button"
          className="flex size-11 shrink-0 items-center justify-center border border-ivory/30 transition-colors hover:border-gold hover:text-gold xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto bg-emerald-deep xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <ul className="mx-auto flex max-w-md flex-col items-center gap-1 px-6 py-10">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.5 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block px-6 py-3 font-display text-2xl tracking-[0.14em] uppercase transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <li className="mt-6">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block bg-gold px-8 py-4 text-xs font-medium tracking-[0.28em] text-emerald-deep uppercase"
                >
                  Enquire Now
                </a>
              </li>
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
