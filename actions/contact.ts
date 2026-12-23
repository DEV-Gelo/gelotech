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
    // Повертаємо нейтральну відповідь, не відправляючи лист
    return {
      success: true,
      message: "Your message has been sent successfully!",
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
      to: ["chichkoff@gmail.com"],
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
