import { Link, useLocation } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";

import { Arrow } from "./primitives";
import { fieldErrors, inquiryCategories, inquirySchema, type InquiryCategory } from "@/lib/inquiry";
import { submitInquiry } from "@/lib/inquiry.functions";
import { cn } from "@/lib/utils";

const inputClass =
  "block w-full border-0 border-b border-input bg-transparent px-0 py-3 text-[1.0625rem] text-foreground placeholder:text-muted-foreground/70 focus:border-ring focus:outline-none focus-visible:outline-none focus:ring-0 aria-[invalid=true]:border-destructive";

function Field({
  label,
  hint,
  error,
  children,
  id,
}: {
  label: string;
  hint?: string;
  error?: string | undefined;
  id: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
        {hint ? <span className="ml-2 font-normal text-muted-foreground">{hint}</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

export function ContactForm({ defaultCategory }: { defaultCategory?: InquiryCategory }) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const send = useServerFn(submitInquiry);
  const { pathname } = useLocation();
  const openedAt = useRef<number>(0);
  const statusRef = useRef<HTMLDivElement | null>(null);

  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    preferredContact: "either" as "email" | "phone" | "either",
    category: (defaultCategory ?? "") as InquiryCategory | "",
    message: "",
    marketingConsent: false,
    website: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const set = <K extends keyof typeof values>(key: K, value: (typeof values)[K]) =>
    setValues((v) => ({ ...v, [key]: value }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return;

    const params = new URLSearchParams(window.location.search);
    const payload = {
      ...values,
      category: values.category || undefined,
      sourcePage: pathname,
      utmSource: params.get("utm_source") ?? undefined,
      utmMedium: params.get("utm_medium") ?? undefined,
      utmCampaign: params.get("utm_campaign") ?? undefined,
      elapsedMs: Date.now() - openedAt.current,
    };

    const parsed = inquirySchema.safeParse(payload);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      setStatus({ kind: "error", message: "A couple of things need a second look." });
      const first = Object.keys(errs)[0];
      if (first) document.getElementById(id(first))?.focus();
      return;
    }

    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const result = await send({ data: payload });
      if (result.ok) {
        setStatus({ kind: "sent" });
      } else {
        setErrors(result.errors ?? {});
        setStatus({ kind: "error", message: result.message });
      }
    } catch {
      setStatus({
        kind: "error",
        message: "We couldn’t reach the server. Check your connection and try again, or give us a call.",
      });
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (status.kind === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border-t border-border pt-10 outline-none">
        <p className="eyebrow">Message received</p>
        <p className="display-sub mt-5 italic">Thanks for reaching out. Someone from our team will be in touch.</p>
      </div>
    );
  }

  const invalid = (name: string) =>
    errors[name] ? { "aria-invalid": true as const, "aria-describedby": `${id(name)}-error` } : {};

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-9">
      <Field id={id("name")} label="Name" error={errors["name"]}>
        <input
          id={id("name")}
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          className={inputClass}
          {...invalid("name")}
        />
      </Field>

      <div className="grid gap-9 sm:grid-cols-2">
        <Field id={id("email")} label="Email" hint="or phone" error={errors["email"]}>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={255}
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            className={inputClass}
            {...invalid("email")}
          />
        </Field>
        <Field id={id("phone")} label="Phone" hint="or email" error={errors["phone"]}>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={30}
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            className={inputClass}
            {...invalid("phone")}
          />
        </Field>
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-foreground">How should we get back to you?</legend>
        <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
          {(
            [
              ["either", "Either is fine"],
              ["email", "Email"],
              ["phone", "Phone"],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="flex min-h-11 cursor-pointer items-center gap-3">
              <input
                type="radio"
                name="preferredContact"
                value={value}
                checked={values.preferredContact === value}
                onChange={() => set("preferredContact", value)}
                className="h-5 w-5 accent-[var(--accent-text)]"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <Field id={id("category")} label="What can we help you with?" error={errors["category"]}>
        <select
          id={id("category")}
          name="category"
          required
          value={values.category}
          onChange={(e) => set("category", e.target.value as InquiryCategory | "")}
          className={cn(inputClass, "appearance-none rounded-none bg-[length:1rem] bg-[right_center] bg-no-repeat pr-8")}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%23888' stroke-width='1.5'%3E%3Cpath d='M3 6l5 5 5-5'/%3E%3C/svg%3E\")",
          }}
          {...invalid("category")}
        >
          <option value="" disabled>
            Choose one
          </option>
          {inquiryCategories.map((c) => (
            <option key={c.value} value={c.value} className="text-obsidian">
              {c.label}
            </option>
          ))}
        </select>
      </Field>

      <Field id={id("message")} label="Message" error={errors["message"]}>
        <textarea
          id={id("message")}
          name="message"
          required
          rows={5}
          maxLength={2000}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          className={cn(inputClass, "resize-y")}
          {...invalid("message")}
        />
      </Field>

      {/* Hidden from people; automated form-fillers tend to complete it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input
          id={id("website")}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => set("website", e.target.value)}
        />
      </div>

      <label className="flex cursor-pointer items-start gap-4 text-[0.9375rem] text-muted-foreground">
        <input
          type="checkbox"
          name="marketingConsent"
          checked={values.marketingConsent}
          onChange={(e) => set("marketingConsent", e.target.checked)}
          className="mt-1 h-5 w-5 shrink-0 accent-[var(--accent-text)]"
        />
        <span>
          Optional: I’d also like to hear from K&amp;K Real Estate Team now and then about listings and
          community events. You can ask us to stop at any time.
        </span>
      </label>

      <div
        ref={statusRef}
        tabIndex={-1}
        role="alert"
        aria-live="assertive"
        className={cn("outline-none", status.kind === "error" ? "border-l-2 border-destructive pl-4 text-destructive" : "sr-only")}
      >
        {status.kind === "error" ? status.message : ""}
      </div>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="group inline-flex min-h-12 items-center justify-center gap-3 bg-primary px-8 py-3 text-[0.9375rem] font-medium tracking-wide text-primary-foreground transition-colors duration-300 hover:bg-accent hover:text-accent-foreground disabled:cursor-wait disabled:opacity-70"
        >
          {status.kind === "sending" ? "Sending…" : status.kind === "error" ? "Try again" : "Send message"}
          <Arrow />
        </button>
        <p className="max-w-sm text-sm text-muted-foreground">
          We only use what you send to reply to you. See our{" "}
          <Link to="/privacy-policy" className="underline underline-offset-4 hover:text-foreground">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
