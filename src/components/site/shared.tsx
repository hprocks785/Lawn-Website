import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 32,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** A photo that unveils from the bottom while settling from a slight zoom. */
export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={cn("overflow-hidden", className)}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1.3, ease: EASE }}
    >
      <motion.div
        className="size-full"
        initial={{ scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 1.8, ease: EASE }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function Ornament({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3 text-gold", className)} aria-hidden>
      <span className="h-px w-12 bg-current opacity-60" />
      <span className="size-1.5 rotate-45 border border-current" />
      <span className="h-px w-12 bg-current opacity-60" />
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "center",
  className,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
  align?: "center" | "left";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <Reveal
      className={cn(
        "flex max-w-3xl flex-col gap-5",
        align === "center" ? "mx-auto items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <p className={cn("eyebrow", dark ? "text-gold" : "text-gold-deep")}>{eyebrow}</p>
      <h2
        className={cn(
          "text-balance text-3xl leading-[1.15] tracking-[0.06em] uppercase sm:text-4xl lg:text-5xl",
          dark ? "text-ivory" : "text-emerald",
        )}
      >
        {title}
      </h2>
      <Ornament />
      {intro ? (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed sm:text-lg",
            dark ? "text-ivory/75" : "text-muted-foreground",
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}

const linkBase =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden px-7 py-3.5 text-[0.72rem] font-medium tracking-[0.28em] uppercase transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

const linkVariants = {
  gold: "bg-gold text-emerald-deep hover:bg-gold-soft hover:shadow-luxe",
  outline: "border border-ivory/50 text-ivory backdrop-blur-sm hover:border-gold hover:bg-ivory/10",
  emerald: "bg-emerald text-ivory hover:bg-emerald-deep hover:shadow-luxe",
  ghost: "border border-emerald/40 text-emerald hover:border-emerald hover:bg-emerald hover:text-ivory",
} as const;

export function LuxeLink({
  href,
  children,
  variant = "gold",
  className,
  arrow = true,
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof linkVariants;
  className?: string;
  arrow?: boolean;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      className={cn(linkBase, linkVariants[variant], className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-ivory/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
      />
      <span className="relative">{children}</span>
      {arrow ? (
        <ArrowRight
          aria-hidden
          className="relative size-4 transition-transform duration-500 group-hover:translate-x-1.5"
        />
      ) : null}
    </a>
  );
}

export const luxeButtonClass = (variant: keyof typeof linkVariants = "gold") =>
  cn(linkBase, linkVariants[variant]);

export function Wordmark({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 40 44" className={cn("text-gold", compact ? "h-8" : "h-10")} aria-hidden>
        <path
          d="M5 42V20C5 11 12 7 20 1.5 28 7 35 11 35 20v22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 42V21c0-6 5-9 10-12.5C25 12 30 15 30 21v21"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.7"
          opacity="0.6"
        />
        <path
          d="M15.5 37V23m9 14V23m-9 7h9"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="20" cy="15" r="1.2" fill="currentColor" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-medium tracking-[0.34em] uppercase",
            compact ? "text-lg" : "text-xl sm:text-2xl",
          )}
        >
          Harsh Lawn
        </span>
        <span className="mt-1.5 text-[0.56rem] tracking-[0.42em] uppercase opacity-70">
          Weddings &amp; Celebrations
        </span>
      </span>
    </span>
  );
}
