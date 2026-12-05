import { NextResponse } from "next/server";
import { Resend } from "resend";
import { enquirySchema } from "@/lib/enquirySchema";
import { siteContent } from "@/data/content";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const submissionBuckets = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const first = forwardedFor.split(",")[0]?.trim();
    if (first) {
      return first;
    }
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "local";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (submissionBuckets.get(ip) ?? []).filter((ts) => ts > windowStart);

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    submissionBuckets.set(ip, timestamps);
    return { allowed: false, retryAfterSeconds };
  }

  timestamps.push(now);
  submissionBuckets.set(ip, timestamps);

  // Periodically prune stale IP entries to keep memory bounded
  if (submissionBuckets.size > 500) {
    for (const [key, list] of submissionBuckets.entries()) {
      const fresh = list.filter((ts) => ts > windowStart);
      if (fresh.length === 0) {
        submissionBuckets.delete(key);
      } else {
        submissionBuckets.set(key, fresh);
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const rateCheck = checkRateLimit(clientIp);

    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many enquiries sent from this connection. Please wait a few minutes and try again, or reach us on WhatsApp.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateCheck.retryAfterSeconds),
          },
        }
      );
    }

    const rawBody: unknown = await request.json();
    const parsed = enquirySchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: siteContent.enquiry.form.errorGeneric,
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, company, email, message, website, sourcePage } = parsed.data;

    // Honeypot triggered: silently accept without dispatching email
    if (website && website.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          message: siteContent.enquiry.form.successMessage,
        },
        { status: 200 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim();
    const fromEmail =
      process.env.ENQUIRY_FROM_EMAIL?.trim() ||
      `${siteContent.brand.name} <onboarding@resend.dev>`;

    if (!apiKey || !toEmail) {
      console.info("[Pandur Enquiry - Local Log]", {
        name,
        company: company || "N/A",
        email,
        message: message || "N/A",
        sourcePage: sourcePage || "unknown",
        receivedAt: new Date().toISOString(),
      });

      return NextResponse.json(
        {
          ok: true,
          mode: "console-fallback",
          message: siteContent.enquiry.form.successMessage,
        },
        { status: 200 }
      );
    }

    const resend = new Resend(apiKey);

    const safeName = escapeHtml(name);
    const safeCompany = escapeHtml(company || "Not provided");
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message || "No additional message provided.");
    const safeSource = escapeHtml(sourcePage || "Website");

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `New Trade Enquiry from ${name}${company ? ` (${company})` : ""}`,
      text: [
        `Brand: ${siteContent.brand.name}`,
        `Name: ${name}`,
        `Company: ${company || "Not provided"}`,
        `Email: ${email}`,
        `Source: ${sourcePage || "Website"}`,
        "",
        "Message:",
        message || "No additional message provided.",
      ].join("\n"),
      html: `
        <div style="font-family: sans-serif; color: #2B1B12; line-height: 1.6;">
          <h2 style="margin-bottom: 12px;">New ${escapeHtml(siteContent.brand.name)} Enquiry</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Company / Store:</strong> ${safeCompany}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Page:</strong> ${safeSource}</p>
          <hr style="border: none; border-top: 1px solid #E8C9A0; margin: 16px 0;" />
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${safeMessage}</p>
        </div>
      `,
    });

    if (error) {
      console.error("[Pandur Enquiry - Resend Error]", error);
      return NextResponse.json(
        {
          ok: false,
          error: siteContent.enquiry.form.errorGeneric,
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        mode: "resend",
        message: siteContent.enquiry.form.successMessage,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[Pandur Enquiry - Unexpected Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error: siteContent.enquiry.form.errorGeneric,
      },
      { status: 400 }
    );
  }
}
