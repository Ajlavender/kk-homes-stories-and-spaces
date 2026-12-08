import { describe, expect, it } from "vitest";

import { MIN_FILL_MS, inquiryCategories, inquirySchema, looksAutomated } from "./inquiry";

const base = { name: "Sam Example", category: "selling", message: "Thinking about listing in the spring." };

describe("contact inquiry rules", () => {
  it("offers exactly the five inquiry categories", () => {
    expect(inquiryCategories.map((c) => c.value)).toEqual(["buying", "selling", "general", "community", "hello"]);
  });

  it("accepts an inquiry with only an email, or only a phone number", () => {
    expect(inquirySchema.safeParse({ ...base, email: "sam@example.com" }).success).toBe(true);
    expect(inquirySchema.safeParse({ ...base, phone: "519-555-0100" }).success).toBe(true);
  });

  it("rejects an inquiry with no way to reply", () => {
    expect(inquirySchema.safeParse(base).success).toBe(false);
  });

  it("requires a name, a category from the list and a message", () => {
    const ok = { ...base, email: "sam@example.com" };
    expect(inquirySchema.safeParse({ ...ok, name: "  " }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...ok, category: "mortgage" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...ok, message: "" }).success).toBe(false);
  });

  it("requires the matching detail for the preferred contact method", () => {
    expect(inquirySchema.safeParse({ ...base, email: "sam@example.com", preferredContact: "phone" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...base, phone: "519-555-0100", preferredContact: "email" }).success).toBe(false);
  });

  it("keeps marketing consent off unless the visitor ticks it", () => {
    const parsed = inquirySchema.parse({ ...base, email: "sam@example.com" });
    expect(parsed.marketingConsent).toBe(false);
  });

  it("flags a filled hidden field or an instant submission as automated", () => {
    expect(looksAutomated({ website: "http://spam.example" })).toBe(true);
    expect(looksAutomated({ elapsedMs: MIN_FILL_MS - 1 })).toBe(true);
    expect(looksAutomated({ website: "", elapsedMs: MIN_FILL_MS })).toBe(false);
  });
});
