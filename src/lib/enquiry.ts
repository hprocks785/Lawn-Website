import { z } from "zod";

export const EVENT_TYPES = [
  "Wedding",
  "Reception",
  "Engagement",
  "Birthday",
  "Family Function",
  "Other",
] as const;

export type EnquiryValues = {
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guests: string;
  notes: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

export const emptyEnquiry: EnquiryValues = {
  name: "",
  phone: "",
  eventType: "",
  eventDate: "",
  guests: "",
  notes: "",
};

/** Strips spaces, dashes and a leading +91 / 0 from an Indian mobile number. */
export function normalisePhone(value: string): string {
  return value.replace(/[\s-]/g, "").replace(/^(\+91|0)/, "");
}

export function toIsoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

const schema = (today: string) =>
  z.object({
    name: z.string().trim().min(2, "Please enter your name").max(80, "Name is too long"),
    phone: z
      .string()
      .refine((v) => /^[6-9]\d{9}$/.test(normalisePhone(v)), "Enter a valid 10-digit mobile number"),
    eventType: z
      .string()
      .refine((v) => (EVENT_TYPES as readonly string[]).includes(v), "Please choose an event type"),
    eventDate: z
      .string()
      .refine((v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), "Please choose a valid date")
      .refine((v) => v === "" || v >= today, "Please choose a date that is not in the past"),
    guests: z
      .string()
      .trim()
      .refine((v) => v === "" || /^[1-9]\d{0,4}$/.test(v), "Enter the number of guests as a whole number"),
    notes: z.string().trim().max(1000, "Please keep this under 1000 characters"),
  });

export function validateEnquiry(
  values: EnquiryValues,
  today: Date = new Date(),
): { ok: true; data: EnquiryValues } | { ok: false; errors: EnquiryErrors } {
  const result = schema(toIsoDate(today)).safeParse(values);
  if (result.success) {
    return { ok: true, data: { ...result.data, phone: normalisePhone(result.data.phone) } };
  }
  const errors: EnquiryErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof EnquiryValues | undefined;
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return { ok: false, errors };
}
