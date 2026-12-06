"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { siteContent } from "@/data/content";
import { enquirySchema } from "@/lib/enquirySchema";
import { Button } from "@/components/Button";

interface EnquiryFormProps {
  sourcePage?: string;
  initialMessage?: string;
  variant?: "card" | "seamless";
  showInterestSelect?: boolean;
  submitLabel?: string;
}

interface FieldErrors {
  name?: string;
  company?: string;
  email?: string;
  message?: string;
}

export function EnquiryForm({
  sourcePage = "Home",
  initialMessage = "",
  variant = "card",
  showInterestSelect = false,
  submitLabel,
}: EnquiryFormProps) {
  const isSeamless = variant === "seamless";
  const formCopy = siteContent.enquiry.form;

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState(initialMessage);
  const [website, setWebsite] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setStatusMessage("");

    const combinedMessage =
      showInterestSelect && interest
        ? `Interested in: ${interest}${message ? `\n\n${message}` : ""}`
        : message;

    const candidate = {
      name,
      company,
      email,
      message: combinedMessage,
      website,
      sourcePage,
    };

    const parsed = enquirySchema.safeParse(candidate);
    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        name: flattened.name?.[0],
        company: flattened.company?.[0],
        email: flattened.email?.[0],
        message: flattened.message?.[0],
      });
      setStatus("error");
      setStatusMessage(formCopy.errorGeneric);
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string[] | undefined>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors({
            name: data.fieldErrors.name?.[0],
            company: data.fieldErrors.company?.[0],
            email: data.fieldErrors.email?.[0],
            message: data.fieldErrors.message?.[0],
          });
        }
        setStatus("error");
        setStatusMessage(data.error || formCopy.errorGeneric);
        return;
      }

      setStatus("success");
      setStatusMessage(data.message || formCopy.successMessage);
      setName("");
      setCompany("");
      setEmail("");
      setInterest("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setStatusMessage(formCopy.errorGeneric);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={
        isSeamless
          ? ""
          : "rounded-3xl border border-espresso/12 bg-white/85 p-6 shadow-card backdrop-blur-xs sm:p-8"
      }
    >
      {/* Honeypot field hidden off-screen for spam protection */}
      <div className="pointer-events-none fixed -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`website-${sourcePage}`}>Website</label>
        <input
          id={`website-${sourcePage}`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`name-${sourcePage}`}
            className="block text-[11px] font-bold uppercase tracking-[0.2em] text-ash"
          >
            {formCopy.nameLabel}{!isSeamless ? <span className="text-caramel"> *</span> : null}
          </label>
          <input
            id={`name-${sourcePage}`}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={isSeamless ? "" : formCopy.namePlaceholder}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? `name-err-${sourcePage}` : undefined}
            className={`mt-2 w-full rounded-2xl border px-4 py-3.5 text-sm text-espresso placeholder:text-espresso/45 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-caramel sm:text-base ${
              isSeamless
                ? "border-espresso/10 bg-white shadow-[0_6px_22px_rgba(34,31,31,0.04)]"
                : "border-espresso/15 bg-cream/65"
            }`}
          />
          {fieldErrors.name ? (
            <p
              id={`name-err-${sourcePage}`}
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#9A3107]"
            >
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`company-${sourcePage}`}
            className="block text-[11px] font-bold uppercase tracking-[0.2em] text-ash"
          >
            {formCopy.companyLabel}{" "}
            <span className="font-semibold text-ash/80">{formCopy.companyOptional}</span>
          </label>
          <input
            id={`company-${sourcePage}`}
            name="company"
            type="text"
            autoComplete="organization"
            placeholder={isSeamless ? "" : formCopy.companyPlaceholder}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className={`mt-2 w-full rounded-2xl border px-4 py-3.5 text-sm text-espresso placeholder:text-espresso/45 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-caramel sm:text-base ${
              isSeamless
                ? "border-espresso/10 bg-white shadow-[0_6px_22px_rgba(34,31,31,0.04)]"
                : "border-espresso/15 bg-cream/65"
            }`}
          />
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div className={showInterestSelect ? "" : "sm:col-span-2"}>
          <label
            htmlFor={`email-${sourcePage}`}
            className="block text-[11px] font-bold uppercase tracking-[0.2em] text-ash"
          >
            {formCopy.emailLabel}{!isSeamless ? <span className="text-caramel"> *</span> : null}
          </label>
          <input
            id={`email-${sourcePage}`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={isSeamless ? "" : formCopy.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? `email-err-${sourcePage}` : undefined}
            className={`mt-2 w-full rounded-2xl border px-4 py-3.5 text-sm text-espresso placeholder:text-espresso/45 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-caramel sm:text-base ${
              isSeamless
                ? "border-espresso/10 bg-white shadow-[0_6px_22px_rgba(34,31,31,0.04)]"
                : "border-espresso/15 bg-cream/65"
            }`}
          />
          {fieldErrors.email ? (
            <p
              id={`email-err-${sourcePage}`}
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#9A3107]"
            >
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        {showInterestSelect ? (
          <div>
            <label
              htmlFor={`interest-${sourcePage}`}
              className="block text-[11px] font-bold uppercase tracking-[0.2em] text-ash"
            >
              I&apos;m interested in
            </label>
            <select
              id={`interest-${sourcePage}`}
              name="interest"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className={`mt-2 w-full rounded-2xl border px-4 py-3.5 text-sm text-espresso focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-caramel sm:text-base ${
                isSeamless
                  ? "border-espresso/10 bg-white shadow-[0_6px_22px_rgba(34,31,31,0.04)]"
                  : "border-espresso/15 bg-cream/65"
              }`}
            >
              <option value="">Select…</option>
              <option value="Distribution">Distribution</option>
              <option value="Retail Stockist">Retail Stockist</option>
              <option value="Food Service">Food Service</option>
              <option value="Territory Partner">Territory Partner</option>
            </select>
          </div>
        ) : null}
      </div>

      <div className="mt-5">
        <label
          htmlFor={`message-${sourcePage}`}
          className="block text-[11px] font-bold uppercase tracking-[0.2em] text-ash"
        >
          {formCopy.messageLabel}{" "}
          <span className="font-semibold text-ash/80">{formCopy.messageOptional}</span>
        </label>
        <textarea
          id={`message-${sourcePage}`}
          name="message"
          rows={4}
          placeholder={isSeamless ? "" : formCopy.messagePlaceholder}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? `msg-err-${sourcePage}` : undefined}
          className={`mt-2 w-full rounded-2xl border px-4 py-3.5 text-sm text-espresso placeholder:text-espresso/45 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-caramel sm:text-base ${
            isSeamless
              ? "border-espresso/10 bg-white shadow-[0_6px_22px_rgba(34,31,31,0.04)]"
              : "border-espresso/15 bg-cream/65"
          }`}
        />
        {fieldErrors.message ? (
          <p
            id={`msg-err-${sourcePage}`}
            role="alert"
            className="mt-1.5 text-xs font-medium text-[#9A3107]"
          >
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      <div aria-live="polite">
        {status === "success" ? (
          <div
            role="status"
            className="mt-5 flex items-start gap-3 rounded-2xl border border-[#2C6B43]/30 bg-cardamom/45 p-4 text-sm text-espresso"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2C6B43]" aria-hidden="true" />
            <div>
              <p className="font-semibold">{formCopy.successTitle}</p>
              <p className="mt-0.5 text-espresso/85">{statusMessage}</p>
            </div>
          </div>
        ) : null}

        {status === "error" && statusMessage ? (
          <div
            role="alert"
            className="mt-5 flex items-start gap-3 rounded-2xl border border-caramel/35 bg-coconut/70 p-4 text-sm text-espresso"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#9A3107]" aria-hidden="true" />
            <p>{statusMessage}</p>
          </div>
        ) : null}
      </div>

      <div className={`mt-6 ${isSeamless ? "flex justify-center" : ""}`}>
        <Button
          type="submit"
          size="lg"
          disabled={status === "submitting"}
          className={isSeamless ? "w-full sm:w-auto px-10" : "w-full sm:w-auto"}
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>
            {status === "submitting"
              ? formCopy.submittingLabel
              : submitLabel || formCopy.submitLabel}
          </span>
        </Button>
      </div>
    </form>
  );
}
