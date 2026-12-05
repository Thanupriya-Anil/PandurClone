import { NextResponse } from "next/server";
import { Resend } from "resend";
import { enquirySchema } from "@/lib/enquirySchema";
import { siteContent } from "@/data/content";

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
      console.info("[Golden Crumb Enquiry - Local Log]", {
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
      console.error("[Golden Crumb Enquiry - Resend Error]", error);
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
    console.error("[Golden Crumb Enquiry - Unexpected Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error: siteContent.enquiry.form.errorGeneric,
      },
      { status: 400 }
    );
  }
}
