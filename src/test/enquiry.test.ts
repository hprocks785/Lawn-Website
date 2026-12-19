import { describe, expect, it } from "vitest";
import { emptyEnquiry, validateEnquiry } from "@/lib/enquiry";

const today = new Date(2026, 11, 16);
const valid = { ...emptyEnquiry, name: "Anita Singh", phone: "9984687682", eventType: "Wedding" };

describe("booking enquiry validation", () => {
  it("accepts a name, a 10-digit mobile number and an event type", () => {
    expect(validateEnquiry(valid, today).ok).toBe(true);
  });

  it("accepts a number written with +91 and spaces, and stores the 10 digits", () => {
    const result = validateEnquiry({ ...valid, phone: "+91 99846 87682" }, today);
    expect(result).toMatchObject({ ok: true, data: { phone: "9984687682" } });
  });

  it("rejects a missing name, a short phone number and a missing event type", () => {
    const result = validateEnquiry({ ...emptyEnquiry, phone: "12345" }, today);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.errors).sort()).toEqual(["eventType", "name", "phone"]);
  });

  it("rejects an event date in the past and accepts today or later", () => {
    expect(validateEnquiry({ ...valid, eventDate: "2026-12-15" }, today).ok).toBe(false);
    expect(validateEnquiry({ ...valid, eventDate: "2026-12-16" }, today).ok).toBe(true);
  });

  it("rejects a guest count that is not a whole number", () => {
    expect(validateEnquiry({ ...valid, guests: "about 200" }, today).ok).toBe(false);
    expect(validateEnquiry({ ...valid, guests: "250" }, today).ok).toBe(true);
  });
});
