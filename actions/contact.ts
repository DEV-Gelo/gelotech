"use server";

import { Resend } from "resend";
import { contactSchema } from "@/lib/validations/contact";

const resend = new Resend(process.env.RESEND_API_KEY);

export type ContactFormState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function sendContactMessage(
  prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Honeypot field check

  const honeypot = formData.get("website");

  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return {
      success: false,
      message: "",
    };
  }

  // Validate form data

  const validatedFields = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    topic: formData.get("topic") || undefined,
    message: formData.get("message"),
  });

  const turnstileToken = formData.get("cf-turnstile-response");

  if (
    typeof turnstileToken !== "string" ||
    !turnstileToken ||
    !process.env.TURNSTILE_SECRET_KEY
  ) {
    return {
      success: false,
      message: "Security verification failed. Please try again.",
    };
  }

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Please check the form fields.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, email, topic, message } = validatedFields.data;

  // Escape HTML to prevent XSS attacks

  const escapeHtml = (value: string) =>
    value.replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char]!,
    );

  const safeName = escapeHtml(name);
  const safeTopic = escapeHtml(topic);

  // Send email through Resend

  try {
    const verificationResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          secret: process.env.TURNSTILE_SECRET_KEY,
          response: turnstileToken,
        }),
      },
    );

    const verificationResult = await verificationResponse.json();

    if (!verificationResult.success) {
      return {
        success: false,
        message: "Security verification failed. Please try again.",
      };
    }
    const { error } = await resend.emails.send({
      from: "GELOTECH <contact@gelotech.website>",
      to: ["contact@gelotech.website"],
      replyTo: email,
      subject: `New Contact Message: ${topic}`,
      text: `
        Name: ${name}
        Email: ${email}
        Topic: ${topic}

        Message:
        ${message}
      `,
    });

    if (error) {
      console.error("Resend error:", error);

      return {
        success: false,
        message: "Failed to send your message. Please try again.",
      };
    }

    // Send automatic confirmation email to the client
    try {
      const { error: confirmationError } = await resend.emails.send({
        from: "GELOTECH <contact@gelotech.website>",
        to: [email],
        subject: "Thank you for contacting GELOTECH!",
        html: `
    <div style="background-color: #0a0a0a; padding: 40px 20px; font-family: Arial, sans-serif;">
      <div style="max-width: 560px; margin: 0 auto; background-color: #141414; border: 1px solid #262626; border-radius: 12px; overflow: hidden;">

        <div style="padding: 32px; border-bottom: 1px solid #262626;">
          <h1 style="margin: 0; color: #e8ff00; font-size: 28px; letter-spacing: 2px;">
            GELOTECH
          </h1>
          <p style="margin: 8px 0 0; color: #999999; font-size: 13px;">
            Web Development & Digital Solutions
          </p>
        </div>

        <div style="padding: 32px;">
          <h2 style="color: #ffffff; font-size: 22px; margin-top: 0;">
            Thank you, ${safeName}!
          </h2>

          <p style="color: #b3b3b3; font-size: 15px; line-height: 1.7;">
            Your message has been successfully received.
            I'll review your inquiry and get back to you as soon as possible.
          </p>

          <div style="margin-top: 28px; padding: 20px; background-color: #1c1c1c; border-radius: 8px; border-left: 3px solid #e8ff00;">
            <p style="margin: 0; color: #e8ff00; font-size: 13px; font-weight: bold;">
              YOUR INQUIRY
            </p>
            <p style="margin: 12px 0 0; color: #ffffff; font-size: 14px;">
              ${safeTopic}
            </p>
          </div>

          <p style="margin-top: 28px; color: #b3b3b3; font-size: 14px; line-height: 1.7;">
            Thank you for your interest in GELOTECH.
            I look forward to connecting with you!
          </p>

          <p style="margin-top: 32px; color: #ffffff; font-size: 14px;">
            Best regards,<br />
            <strong style="color: #e8ff00;">Oleg Chychkov</strong>
          </p>
        </div>

        <div style="padding: 20px 32px; background-color: #101010; border-top: 1px solid #262626;">
          <p style="margin: 0; color: #777777; font-size: 12px; text-align: center;">
            © ${new Date().getFullYear()} GELOTECH. All rights reserved.
          </p>
          <p style="margin: 10px 0 0; text-align: center;">
            <a href="https://www.gelotech.website" style="color: #e8ff00; font-size: 12px; text-decoration: none;">
              www.gelotech.website
            </a>
          </p>
        </div>

      </div>
    </div>
  `,
      });

      if (confirmationError) {
        console.error("Confirmation email error:", confirmationError);
      }
    } catch (confirmationSendError) {
      console.error("Confirmation email error:", confirmationSendError);
    }

    return {
      success: true,
      message: "Your message has been sent successfully!",
    };
  } catch (error) {
    console.error("Contact form error:", error);

    return {
      success: false,
      message: "Something went wrong. Please try again later.",
    };
  }
}
