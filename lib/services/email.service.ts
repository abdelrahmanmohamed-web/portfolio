// Build email content
// Send email through provider
// Return success or failure result
import { Resend } from "resend";
import type { ContactFormData } from "@/types/contact";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export default async function sendContactEmail({
  name,
  email,
  message,
}: ContactFormData): Promise<{ success: boolean }> {
  const apiKey = process.env.RESEND_API_KEY;
  const myEmail = process.env.MY_EMAIL;
  if (!apiKey || !myEmail) {
    console.error("RESEND_API_KEY or MY_EMAIL is not configured.");
    return { success: false };
  }

  try {
    const resend = new Resend(apiKey);
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");
    const { error } = await resend.emails.send({
      from: "Abdelrhman Mohamed <contact@contact.abdelrhman.online>",
      to: myEmail,
      replyTo: email,
      subject: `Portfolio Contact: ${safeName}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #333;">
          <h2>You received a new message from your portfolio website:</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Message:</strong></p>
          <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #7b1f35; border-radius: 4px;">
            ${safeMessage}
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return { success: false };
    }

    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false };
  }
}
