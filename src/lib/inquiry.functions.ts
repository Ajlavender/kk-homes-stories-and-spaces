import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";

import {
  RATE_LIMIT_MAX,
  RATE_LIMIT_WINDOW_MINUTES,
  fieldErrors,
  inquirySchema,
  looksAutomated,
  type InquiryResult,
} from "./inquiry";

async function hashIp(ip: string) {
  const bytes = new TextEncoder().encode(`kk-inquiry:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 40);
}

// Saves a contact-form inquiry. Success is only returned once the record exists.
export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => data)
  .handler(async ({ data }): Promise<InquiryResult> => {
    const parsed = inquirySchema.safeParse(data);
    if (!parsed.success) {
      return {
        ok: false,
        reason: "invalid",
        message: "A couple of things need a second look.",
        errors: fieldErrors(parsed.error),
      };
    }
    const v = parsed.data;

    if (looksAutomated(v)) {
      return {
        ok: false,
        reason: "blocked",
        message: "That was quick. Please take a moment and try sending again.",
      };
    }

    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

      const ip = getRequestIP({ xForwardedFor: true }) ?? "unknown";
      const ipHash = await hashIp(ip);
      const since = new Date(Date.now() - RATE_LIMIT_WINDOW_MINUTES * 60_000).toISOString();

      const { count, error: countError } = await supabaseAdmin
        .from("inquiries")
        .select("id", { count: "exact", head: true })
        .eq("ip_hash", ipHash)
        .gte("created_at", since);
      if (countError) throw countError;
      if ((count ?? 0) >= RATE_LIMIT_MAX) {
        return {
          ok: false,
          reason: "rate_limited",
          message: "We’ve received a few messages from you already. Please give us a call if it’s urgent.",
        };
      }

      const { data: row, error } = await supabaseAdmin
        .from("inquiries")
        .insert({
          name: v.name,
          email: v.email ?? null,
          phone: v.phone ?? null,
          preferred_contact: v.preferredContact,
          category: v.category,
          message: v.message,
          marketing_consent: v.marketingConsent,
          source_page: v.sourcePage ?? null,
          utm_source: v.utmSource ?? null,
          utm_medium: v.utmMedium ?? null,
          utm_campaign: v.utmCampaign ?? null,
          ip_hash: ipHash,
          // HighLevel is not connected yet. When a key is added, send the
          // contact here (after the save) and record the outcome on this row.
          crm_status: "not_configured",
        })
        .select("id")
        .single();
      if (error || !row) throw error ?? new Error("Inquiry was not recorded");

      return { ok: true };
    } catch (err) {
      // Log the failure without the visitor's personal details.
      console.error("[inquiry] save failed", err instanceof Error ? err.message : "unknown error");
      return {
        ok: false,
        reason: "failed",
        message: "Sorry, that didn’t go through on our end. Please try again, or give us a call.",
      };
    }
  });
