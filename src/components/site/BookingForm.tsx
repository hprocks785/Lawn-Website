import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Phone } from "lucide-react";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { contacts, formatPhone, telHref } from "@/content/site";
import {
  EVENT_TYPES,
  emptyEnquiry,
  toIsoDate,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryValues,
} from "@/lib/enquiry";
import { cn } from "@/lib/utils";
import { luxeButtonClass } from "./shared";

const fieldClass =
  "w-full border-0 border-b border-input bg-transparent px-0 py-3 text-base text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-gold-deep focus:outline-hidden aria-invalid:border-destructive";

function Field({
  label,
  error,
  optional,
  className,
  children,
}: {
  label: string;
  error?: string | undefined;
  optional?: boolean;
  className?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow block text-[0.62rem] text-emerald">
        {label}
        {optional ? <span className="ml-2 tracking-[0.2em] text-muted-foreground normal-case">(optional)</span> : null}
      </label>
      {children({ id, "aria-invalid": Boolean(error), ...(error ? { "aria-describedby": errorId } : {}) })}
      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function BookingForm() {
  const [values, setValues] = useState<EnquiryValues>(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submitted, setSubmitted] = useState<EnquiryValues | null>(null);
  const [minDate, setMinDate] = useState<string | undefined>(undefined);

  const set = (key: keyof EnquiryValues) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => {
      const { [key]: _removed, ...rest } = e;
      return rest;
    });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateEnquiry(values);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitted(result.data);
  };

  return (
    <div className="relative border border-gold/40 bg-card p-7 shadow-luxe sm:p-10">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="done"
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center py-6 text-center"
          >
            <CheckCircle2 aria-hidden className="size-12 text-gold-deep" strokeWidth={1.1} />
            <h3 className="mt-5 text-3xl tracking-[0.04em] text-emerald">
              Thank you, {submitted.name}
            </h3>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              Your {submitted.eventType.toLowerCase()} details are noted here. To confirm your
              enquiry, please call us directly — online enquiries are not yet sent to our team.
            </p>
            <div className="mt-8 grid w-full gap-3 sm:grid-cols-2">
              {contacts.map((c) => (
                <a key={c.phone} href={telHref(c.phone)} className={cn(luxeButtonClass("emerald"), "flex-col gap-1 px-4")}>
                  <span className="inline-flex items-center gap-2">
                    <Phone aria-hidden className="size-3.5" />
                    Call {c.name}
                  </span>
                  <span className="tracking-[0.2em] text-gold">{formatPhone(c.phone)}</span>
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setSubmitted(null);
                setValues(emptyEnquiry);
              }}
              className="mt-8 text-xs tracking-[0.24em] text-emerald uppercase underline decoration-gold underline-offset-8 transition-colors hover:text-gold-deep"
            >
              Make another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-7 sm:grid-cols-2"
          >
            <div className="sm:col-span-2">
              <h3 className="text-3xl tracking-[0.04em] text-emerald">Booking Enquiry</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Share a few details about your celebration.
              </p>
            </div>
            <Field label="Your Name" error={errors.name}>
              {(p) => (
                <input {...p} type="text" autoComplete="name" maxLength={80} value={values.name}
                  onChange={(e) => set("name")(e.target.value)} className={fieldClass} />
              )}
            </Field>
            <Field label="Phone Number" error={errors.phone}>
              {(p) => (
                <input {...p} type="tel" inputMode="tel" autoComplete="tel" maxLength={16} value={values.phone}
                  onChange={(e) => set("phone")(e.target.value)} className={fieldClass} />
              )}
            </Field>
            <Field label="Event Type" error={errors.eventType}>
              {(p) => (
                <select {...p} value={values.eventType} onChange={(e) => set("eventType")(e.target.value)}
                  className={cn(fieldClass, "cursor-pointer")}>
                  <option value="">Select an event</option>
                  {EVENT_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              )}
            </Field>
            <Field label="Expected Event Date" optional error={errors.eventDate}>
              {(p) => (
                <input {...p} type="date" min={minDate} value={values.eventDate}
                  onFocus={() => setMinDate(toIsoDate(new Date()))}
                  onChange={(e) => set("eventDate")(e.target.value)} className={fieldClass} />
              )}
            </Field>
            <Field label="Approximate Number of Guests" optional error={errors.guests} className="sm:col-span-2">
              {(p) => (
                <input {...p} type="text" inputMode="numeric" maxLength={5} value={values.guests}
                  onChange={(e) => set("guests")(e.target.value)} className={fieldClass} />
              )}
            </Field>
            <Field label="Additional Requirements" optional error={errors.notes} className="sm:col-span-2">
              {(p) => (
                <textarea {...p} rows={3} maxLength={1000} value={values.notes}
                  onChange={(e) => set("notes")(e.target.value)} className={cn(fieldClass, "resize-none")} />
              )}
            </Field>
            <button type="submit" className={cn(luxeButtonClass("emerald"), "sm:col-span-2")}>
              Submit Enquiry
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
