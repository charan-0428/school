import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations/contact";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Server-side validation
    const result = contactSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid form data", issues: result.error.flatten() },
        { status: 400 }
      );
    }

    const { name, email, service, message } = result.data;

    const serviceLabels: Record<string, string> = {
      devops: "DevOps & Cloud",
      web: "Web Development",
      app: "App Development",
      other: "Other",
    };

    // Send email via Resend
    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const CONTACT_EMAIL = process.env.CONTACT_EMAIL;

    if (!RESEND_API_KEY || !CONTACT_EMAIL) {
      console.error("Missing RESEND_API_KEY or CONTACT_EMAIL env vars");
      // In development without env vars, log and return success for testing
      if (process.env.NODE_ENV === "development") {
        console.log("📧 [DEV] Contact form submission:", { name, email, service, message });
        return NextResponse.json({ success: true });
      }
      return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
    }

    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head><meta charset="utf-8" /></head>
        <body style="font-family: system-ui, sans-serif; background: #020817; color: #f8fafc; padding: 32px;">
          <div style="max-width: 600px; margin: 0 auto;">
            <div style="background: #0f172a; border: 1px solid #1e293b; border-radius: 12px; padding: 32px;">
              <h1 style="color: #3b82f6; font-size: 24px; margin: 0 0 24px;">
                New Contact Form Submission
              </h1>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #1e293b; color: #94a3b8; width: 140px;">Name</td>
                  <td style="padding: 12px 0; border-bottom: 1px solid #1e293b; color: #f8fafc; font-weight: 600;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #1e293b; color: #94a3b8;">Email</td>
                  <td style="padding: 12px 0; border-bottom: 1px solid #1e293b; color: #f8fafc;">
                    <a href="mailto:${email}" style="color: #3b82f6;">${email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #1e293b; color: #94a3b8;">Service</td>
                  <td style="padding: 12px 0; border-bottom: 1px solid #1e293b; color: #f8fafc;">${serviceLabels[service]}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px 0 0; color: #94a3b8; vertical-align: top;">Message</td>
                  <td style="padding: 12px 0 0; color: #f8fafc; white-space: pre-wrap;">${message}</td>
                </tr>
              </table>
            </div>
            <p style="text-align: center; color: #475569; font-size: 12px; margin-top: 24px;">
              Sent from your OwnApp portfolio contact form
            </p>
          </div>
        </body>
      </html>
    `;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [CONTACT_EMAIL],
        reply_to: email,
        subject: `[OwnApp] New inquiry from ${name} — ${serviceLabels[service]}`,
        html: emailHtml,
      }),
    });

    if (!resendRes.ok) {
      const err = await resendRes.json();
      console.error("Resend error:", err);
      return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
