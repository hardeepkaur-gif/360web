import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const OWNER_EMAIL = "info@360websolutions.co.uk";
const SMTP_USER = process.env.SMTP_USER ?? OWNER_EMAIL;
const SMTP_PASS = process.env.SMTP_PASS ?? "";

const MAX = {
  name: 100,
  email: 200,
  phone: 30,
  company: 200,
  message: 2000,
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: SMTP_USER, pass: SMTP_PASS },
});

function asTrimmedString(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (value == null) return "";
  return String(value).trim();
}

type TurnstileVerifyResult =
  | { ok: true }
  | { ok: false; status: number; error: string };

async function verifyTurnstile(
  token: string,
  remoteip: string | undefined,
): Promise<TurnstileVerifyResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      console.error("TURNSTILE_SECRET_KEY is not set");
      return {
        ok: false,
        status: 500,
        error: "Verification is not configured.",
      };
    }
    return { ok: true };
  }

  if (!token) {
    return {
      ok: false,
      status: 400,
      error: "Please complete the verification and try again.",
    };
  }

  const body = new URLSearchParams();
  body.set("secret", secret);
  body.set("response", token);
  if (remoteip) body.set("remoteip", remoteip);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
        signal: controller.signal,
      },
    );
    const data = (await res.json()) as {
      success?: boolean;
      "error-codes"?: string[];
    };

    if (data.success !== true) {
      console.warn(
        "[contact] turnstile failed",
        data["error-codes"] ?? ["unknown"],
      );
      return {
        ok: false,
        status: 400,
        error: "Verification failed. Please refresh and try again.",
      };
    }

    return { ok: true };
  } catch (err) {
    console.error("[contact] turnstile verify request failed:", err);
    return {
      ok: false,
      status: 503,
      error: "Verification service is unavailable. Please try again in a moment.",
    };
  } finally {
    clearTimeout(timer);
  }
}

/* ------------------------------------------------------------------ */
/*  Owner notification                                                 */
/* ------------------------------------------------------------------ */
function ownerHtml(d: Record<string, string>, formType: string) {
  const heading =
    formType === "booking"
      ? "New Strategy Session Request"
      : formType === "lead"
        ? "New Hero Lead Form Enquiry"
        : "New Contact Form Message";

  const rows = Object.entries(d)
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;font-weight:600;color:#0F2A4A;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:8px 12px;color:#333">${v}</td></tr>`,
    )
    .join("");

  return `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto">
      <div style="background:#0F2A4A;padding:24px 32px;border-radius:12px 12px 0 0">
        <h1 style="margin:0;font-size:20px;color:#fff">${heading}</h1>
        <p style="margin:6px 0 0;font-size:13px;color:#8CA0BD">360 Web Solutions — Website Enquiry</p>
      </div>
      <div style="background:#fff;padding:24px 32px;border:1px solid #E5E7EB;border-top:none;border-radius:0 0 12px 12px">
        <table style="width:100%;border-collapse:collapse">${rows}</table>
        <p style="margin:24px 0 0;font-size:12px;color:#999">This email was sent automatically from your website contact form.</p>
      </div>
    </div>`;
}

/* ------------------------------------------------------------------ */
/*  Thank-you email to the user                                        */
/* ------------------------------------------------------------------ */
function thankYouHtml(name: string, formType: string) {
  const firstName = name.split(" ")[0] || "there";
  const body =
    formType === "booking"
      ? `<p style="color:#333;line-height:1.7">Thank you for requesting a free strategy session with <strong>360 Web Solutions</strong>. We&rsquo;ve received your booking details and a member of our team will confirm your session by email within one business day.</p>
        <p style="color:#333;line-height:1.7">In the meantime, feel free to explore our <a href="https://360websolutions.co.uk/case-studies" style="color:#FF4D3A">case studies</a> to see how we help businesses like yours grow.</p>`
      : formType === "lead"
        ? `<p style="color:#333;line-height:1.7">Thank you for requesting a free marketing review with <strong>360 Web Solutions</strong>. We&rsquo;ve received your details and one of our strategists will be in touch within one business day.</p>
           <p style="color:#333;line-height:1.7">In the meantime, explore our <a href="https://360websolutions.co.uk/case-studies" style="color:#FF4D3A">case studies</a> to see the results we deliver.</p>`
        : `<p style="color:#333;line-height:1.7">Thank you for reaching out to <strong>360 Web Solutions</strong>. We&rsquo;ve received your message and one of our team members will get back to you as soon as possible.</p>
         <p style="color:#333;line-height:1.7">We typically respond within one business day. If your enquiry is urgent, call us at <a href="tel:+442071835339" style="color:#FF4D3A">+44 (0)20 7183 5339</a>.</p>`;

  return `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F4F6F9;font-family:Inter,Arial,sans-serif">
      <tr>
        <td align="center" style="padding:32px 16px">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid #E2E8F0;border-radius:16px;box-shadow:0 12px 40px rgba(15,42,74,0.10);overflow:hidden">
            <tr>
              <td style="background:#ffffff;padding:28px 32px 24px;text-align:center;border-bottom:1px solid #EEF1F5">
                <img src="https://360websolutions.co.uk/assets/images/logo-360-web-it.png" alt="360 Web Solutions" width="78" height="44" style="display:block;margin:0 auto;border:0;height:44px;width:auto;max-width:100%" />
              </td>
            </tr>
            <tr>
              <td style="padding:32px;background:#ffffff">
                <h2 style="margin:0 0 16px;font-size:22px;color:#0F2A4A">Hi ${firstName},</h2>
                ${body}
                <hr style="border:none;border-top:1px solid #E5E7EB;margin:28px 0" />
                <p style="font-size:13px;color:#888;margin:0">360 Web Solutions — Digital Marketing Agency, London, UK<br/>
                <a href="https://360websolutions.co.uk" style="color:#FF4D3A;text-decoration:none">360websolutions.co.uk</a></p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>`;
}

/* ------------------------------------------------------------------ */
/*  POST handler                                                       */
/* ------------------------------------------------------------------ */
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;

    // Honeypot: bots that fill "hp_ref_x7" get a fake success — no email sent.
    if (typeof body.hp_ref_x7 === "string" && body.hp_ref_x7.trim() !== "") {
      console.warn("contact honeypot tripped");
      return NextResponse.json({ ok: true });
    }

    const formType = asTrimmedString(body.formType) || "contact";
    const name = asTrimmedString(body.name);
    const email = asTrimmedString(body.email);
    const phone = asTrimmedString(body.phone);
    const company = asTrimmedString(body.company);
    const message = asTrimmedString(body.message);
    const preferred_date = asTrimmedString(body.preferred_date);
    const preferred_time = asTrimmedString(body.preferred_time);
    const industry = asTrimmedString(body.industry);
    const services = asTrimmedString(body.services);
    const timezone = asTrimmedString(body.timezone);

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 },
      );
    }

    if (name.length > MAX.name) {
      return NextResponse.json(
        { error: `Name must be ${MAX.name} characters or fewer.` },
        { status: 400 },
      );
    }

    if (email.length > MAX.email) {
      return NextResponse.json(
        { error: `Email must be ${MAX.email} characters or fewer.` },
        { status: 400 },
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 },
      );
    }

    if (phone.length > MAX.phone) {
      return NextResponse.json(
        { error: `Phone must be ${MAX.phone} characters or fewer.` },
        { status: 400 },
      );
    }

    if (company.length > MAX.company) {
      return NextResponse.json(
        { error: `Company must be ${MAX.company} characters or fewer.` },
        { status: 400 },
      );
    }

    if (message.length > MAX.message) {
      return NextResponse.json(
        { error: `Message must be ${MAX.message} characters or fewer.` },
        { status: 400 },
      );
    }

    const turnstileToken = asTrimmedString(body.turnstileToken);
    const forwarded = req.headers.get("x-forwarded-for");
    const remoteip = forwarded
      ? forwarded.split(",")[0]?.trim() || undefined
      : undefined;
    const turnstile = await verifyTurnstile(turnstileToken, remoteip);
    if (!turnstile.ok) {
      return NextResponse.json(
        { error: turnstile.error },
        { status: turnstile.status },
      );
    }

    if (!SMTP_PASS || !SMTP_USER) {
      console.error("[contact] SMTP_USER or SMTP_PASS not set — cannot send email");
      return NextResponse.json(
        { error: "Email service is not configured. Please call us directly." },
        { status: 503 },
      );
    }

    const ownerData: Record<string, string> =
      formType === "booking"
        ? {
            Name: name,
            Email: email,
            Phone: phone,
            Company: company,
            "Preferred Date": preferred_date,
            "Preferred Time": preferred_time,
            Industry: industry,
            "Services Interested": services,
            Timezone: timezone,
            Message: message,
          }
        : formType === "lead"
          ? {
              Name: name,
              Email: email,
              Phone: phone,
              Service: services,
              Source: "Homepage Hero Form",
            }
          : {
              Name: name,
              Email: email,
              Phone: phone,
              Company: company,
              Message: message,
            };

    const ownerSubject =
      formType === "booking"
        ? `New Strategy Session Request from ${name}`
        : formType === "lead"
          ? `New Hero Lead from ${name}`
          : `New Contact Message from ${name}`;

    await Promise.all([
      transporter.sendMail({
        from: `"360 Web Solutions" <${SMTP_USER}>`,
        to: OWNER_EMAIL,
        subject: ownerSubject,
        html: ownerHtml(ownerData, formType),
        replyTo: email,
      }),

      transporter.sendMail({
        from: `"360 Web Solutions" <${SMTP_USER}>`,
        to: email,
        subject:
          formType === "booking"
            ? "Your Strategy Session Request — 360 Web Solutions"
            : formType === "lead"
              ? "Your Free Marketing Review Request — 360 Web Solutions"
              : "Thank you for contacting 360 Web Solutions",
        html: thankYouHtml(name, formType),
      }),
    ]);

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    console.error("[contact] email error:", err);
    return NextResponse.json(
      { error: "Failed to send email. Please try again." },
      { status: 500 },
    );
  }
}
