import { z } from "zod";

// Shared rules for the website contact form, used by the form and the server.

export const inquiryCategories = [
  { value: "buying", label: "Buying", crmLabel: "Website Inquiry — Buyer" },
  { value: "selling", label: "Selling", crmLabel: "Website Inquiry — Seller" },
  { value: "general", label: "General real estate question", crmLabel: "Website Inquiry — General" },
  { value: "community", label: "Community or fundraising", crmLabel: "Website Inquiry — Community" },
  { value: "hello", label: "Just saying hello", crmLabel: "Website Inquiry — General" },
] as const;

export type InquiryCategory = (typeof inquiryCategories)[number]["value"];

const categoryValues = inquiryCategories.map((c) => c.value) as [InquiryCategory, ...InquiryCategory[]];

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined));

export const inquirySchema = z
  .object({
    name: z.string().trim().min(1, "Please tell us your name.").max(100, "That name is a bit long."),
    email: z
      .string()
      .trim()
      .max(255)
      .optional()
      .transform((v) => (v ? v : undefined))
      .refine((v) => v === undefined || z.email().safeParse(v).success, "That email doesn’t look right."),
    phone: z
      .string()
      .trim()
      .max(30)
      .optional()
      .transform((v) => (v ? v : undefined))
      .refine(
        (v) => v === undefined || (/^[0-9+()\-.\s]+$/.test(v) && v.replace(/\D/g, "").length >= 10),
        "Please include the full phone number with area code.",
      ),
    preferredContact: z.enum(["email", "phone", "either"]).default("either"),
    category: z.enum(categoryValues, "Please choose what we can help with."),
    message: z
      .string()
      .trim()
      .min(1, "Please add a short message.")
      .max(2000, "Please keep your message under 2,000 characters."),
    // Marketing consent is separate, optional and never pre-checked.
    marketingConsent: z.boolean().default(false),
    sourcePage: optionalText(300),
    utmSource: optionalText(120),
    utmMedium: optionalText(120),
    utmCampaign: optionalText(120),
    // Spam checks: a hidden field people never see, and how long the form was open.
    website: z.string().max(200).optional(),
    elapsedMs: z.number().int().nonnegative().optional(),
  })
  .superRefine((v, ctx) => {
    if (!v.email && !v.phone) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "Please add an email or a phone number so we can reply." });
    }
    if (v.preferredContact === "email" && !v.email) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "Please add the email you’d like us to use." });
    }
    if (v.preferredContact === "phone" && !v.phone) {
      ctx.addIssue({ code: "custom", path: ["phone"], message: "Please add the number you’d like us to call." });
    }
  });

export type InquiryInput = z.input<typeof inquirySchema>;
export type Inquiry = z.output<typeof inquirySchema>;

export const MIN_FILL_MS = 2500;
export const RATE_LIMIT_MAX = 5;
export const RATE_LIMIT_WINDOW_MINUTES = 15;

export function looksAutomated(v: { website?: string | undefined; elapsedMs?: number | undefined }) {
  if (v.website && v.website.trim() !== "") return true;
  if (v.elapsedMs !== undefined && v.elapsedMs < MIN_FILL_MS) return true;
  return false;
}

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

export type InquiryResult =
  | { ok: true }
  | { ok: false; reason: "invalid" | "rate_limited" | "blocked" | "failed"; message: string; errors?: Record<string, string> };
