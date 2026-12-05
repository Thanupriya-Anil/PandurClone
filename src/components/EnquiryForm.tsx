"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { siteContent } from "@/data/content";
import { enquirySchema } from "@/lib/enquirySchema";
import { Button } from "@/components/Button";

interface EnquiryFormProps {
  sourcePage?: string;
  initialMessage?: string;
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
}: EnquiryFormProps) {
  const formCopy = siteContent.enquiry.form;

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(initialMessage);
  const [website, setWebsite] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setStatusMessage("");

    const candidate = {
      name,
      company,
      email,
      message,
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
      className="rounded-2xl border border-espresso/12 bg-cream p-6 shadow-card sm:p-8"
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
            className="block text-sm font-semibold text-espresso"
          >
            {formCopy.nameLabel} <span className="text-caramel">*</span>
          </label>
          <input
            id={`name-${sourcePage}`}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={formCopy.namePlaceholder}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? `name-err-${sourcePage}` : undefined}
            className="mt-1.5 w-full rounded-xl border border-espresso/20 bg-white px-4 py-3 text-sm text-espresso placeholder:text-espresso/45 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-caramel sm:text-base"
          />
          {fieldErrors.name ? (
            <p
              id={`name-err-${sourcePage}`}
              role="alert"
              className="mt-1.5 text-xs font-medium text-caramel"
            >
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`company-${sourcePage}`}
            className="block text-sm font-semibold text-espresso"
          >
            {formCopy.companyLabel}{" "}
            <span className="font-normal text-espresso/65">{formCopy.companyOptional}</span>
          </label>
          <input
            id={`company-${sourcePage}`}
            name="company"
            type="text"
            autoComplete="organization"
            placeholder={formCopy.companyPlaceholder}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-espresso/20 bg-white px-4 py-3 text-sm text-espresso placeholder:text-espresso/45 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-caramel sm:text-base"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor={`email-${sourcePage}`}
          className="block text-sm font-semibold text-espresso"
        >
          {formCopy.emailLabel} <span className="text-caramel">*</span>
        </label>
        <input
          id={`email-${sourcePage}`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={formCopy.emailPlaceholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? `email-err-${sourcePage}` : undefined}
          className="mt-1.5 w-full rounded-xl border border-espresso/20 bg-white px-4 py-3 text-sm text-espresso placeholder:text-espresso/45 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-caramel sm:text-base"
        />
        {fieldErrors.email ? (
          <p
            id={`email-err-${sourcePage}`}
            role="alert"
            className="mt-1.5 text-xs font-medium text-caramel"
          >
            {fieldErrors.email}
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        <label
          htmlFor={`message-${sourcePage}`}
          className="block text-sm font-semibold text-espresso"
        >
          {formCopy.messageLabel}{" "}
          <span className="font-normal text-espresso/65">{formCopy.messageOptional}</span>
        </label>
        <textarea
          id={`message-${sourcePage}`}
          name="message"
          rows={4}
          placeholder={formCopy.messagePlaceholder}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? `msg-err-${sourcePage}` : undefined}
          className="mt-1.5 w-full rounded-xl border border-espresso/20 bg-white px-4 py-3 text-sm text-espresso placeholder:text-espresso/45 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-caramel sm:text-base"
        />
        {fieldErrors.message ? (
          <p
            id={`msg-err-${sourcePage}`}
            role="alert"
            className="mt-1.5 text-xs font-medium text-caramel"
          >
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      {status === "success" ? (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border border-[#2C6B43]/30 bg-cardamom/45 p-4 text-sm text-espresso"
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
          className="mt-5 flex items-start gap-3 rounded-xl border border-caramel/35 bg-coconut/70 p-4 text-sm text-espresso"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-caramel" aria-hidden="true" />
          <p>{statusMessage}</p>
        </div>
      ) : null}

      <div className="mt-6">
        <Button
          type="submit"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>
            {status === "submitting" ? formCopy.submittingLabel : formCopy.submitLabel}
          </span>
        </Button>
      </div>
    </form>
  );
}
